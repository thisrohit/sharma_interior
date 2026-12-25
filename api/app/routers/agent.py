"""AI design assistant: interprets prompts, suggests catalog + web designs."""
import json
import re
import urllib.parse
import urllib.request
from typing import Any

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api/agent", tags=["agent"])

FURNITURE_SYNONYMS = {
    "tv": "tv-unit", "television": "tv-unit", "tv unit": "tv-unit", "tv stand": "tv-unit",
    "sofa": "sofa", "couch": "sofa", "sectional": "sofa",
    "armchair": "armchair", "chair": "armchair", "accent chair": "armchair",
    "bed": "bed", "double bed": "bed", "queen bed": "bed",
    "dining": "dining-table", "dining table": "dining-table",
    "coffee table": "coffee-table", "tea table": "coffee-table",
    "bookshelf": "bookshelf", "shelf": "bookshelf", "bookcase": "bookshelf",
    "lamp": "floor-lamp", "floor lamp": "floor-lamp", "lighting": "floor-lamp",
    "plant": "plant", "indoor plant": "plant",
}

COLORS = {
    "white": "#EDE7DC", "off white": "#F2EDE4", "ivory": "#F5EFE2",
    "beige": "#C8B59B", "cream": "#E8DCC8", "greige": "#B5ABA0", "taupe": "#9A8B7A",
    "grey": "#8B8B8B", "gray": "#8B8B8B", "charcoal": "#3B3734", "black": "#2B2825",
    "brown": "#6E4B35", "walnut": "#6E4B35", "wood": "#8A6B4F",
    "blue": "#8FA3B0", "navy": "#46586B", "teal": "#3E6B6B",
    "green": "#7A8C78", "sage": "#7A8C78", "olive": "#6B7248", "forest": "#495D4D",
    "red": "#A8503C", "terracotta": "#B56E52", "orange": "#C67B4E",
    "yellow": "#C69A52", "mustard": "#C69A52", "gold": "#C9A86A",
    "pink": "#C99884", "blush": "#C99884", "purple": "#7A5C78",
}

CEILING_PATTERNS = {"cove": "cove", "coffered": "coffered", "slat": "slats", "slats": "slats", "tray": "tray", "false ceiling": "none", "pop": "pop"}
FLOOR_PATTERNS = {"oak": "oak", "wood": "oak", "plank": "oak", "herringbone": "herringbone", "travertine": "travertine", "terrazzo": "terrazzo", "marble": "travertine", "tile": "travertine", "carpet": "none"}
WALLPAPERS = {"stripe": "stripes", "stripes": "stripes", "grid": "grid", "geometric": "grid", "diamond": "diamonds", "floral": "botanical", "botanical": "botanical", "flower": "botanical", "herringbone": "herringbone", "trellis": "trellis", "texture": "stripes"}

SURFACE_WORDS = {
    "ceiling": "ceiling", "celling": "ceiling", "roof": "ceiling",
    "floor": "floor", "flooring": "floor", "ground": "floor",
    "wall": "wall", "walls": "wall", "paper": "wall", "wallpaper": "wall",
}


def _opt(n: int, label: str, kind: str, **payload: Any) -> dict:
    return {"n": n, "label": label, "kind": kind, **payload}


def _detect_surface(text: str) -> str:
    for word, surf in SURFACE_WORDS.items():
        if word in text:
            return surf
    return "wall"


def _openverse(query: str, per_page: int = 4) -> list[dict]:
    try:
        url = (
            "https://api.openverse.org/v1/images/?"
            + urllib.parse.urlencode({"q": query, "per_page": per_page, "license_type": "all"})
        )
        req = urllib.request.Request(url, headers={"User-Agent": "sharma-interior-demo/1.0"})
        with urllib.request.urlopen(req, timeout=8) as res:
            data = json.loads(res.read().decode())
        out = []
        for r in data.get("results", []):
            img = r.get("url") or r.get("thumbnail")
            if img:
                out.append({"title": (r.get("title") or "Design idea")[:60], "url": img})
        return out
    except Exception:
        return []


class ChatIn(BaseModel):
    message: str


@router.post("/chat")
def chat(body: ChatIn):
    text = body.message.lower().strip()
    options: list[dict] = []
    reply = ""

    # --- greetings / help ---
    if re.search(r"\b(hi|hello|hey|namaste)\b", text) and len(text) < 20:
        return {"reply": "Hello! I'm your AI design assistant. Try: 'paint the walls sage green', 'add a TV unit', 'cove ceiling lighting', or 'show me modern bedroom ideas'.", "options": []}
    if "help" in text or "what can you do" in text:
        return {
            "reply": "I can repaint walls/ceilings/floors, apply wallpaper & ceiling & floor designs, place furniture, and pull live design inspiration from the web. Examples: 'make walls warm beige', 'herringbone floor', 'add a sofa', 'latest tv unit designs'.",
            "options": [],
        }

    surface = _detect_surface(text)

    # --- color repaint ---
    matched_color = None
    for name, hexv in COLORS.items():
        if re.search(rf"\b{re.escape(name)}\b", text):
            matched_color = (name, hexv)
            break
    if matched_color and re.search(r"\b(paint|colour|color|repaint|shade|tint|make|change|wall|ceiling|floor)\b", text):
        name, hexv = matched_color
        options.append(_opt(1, f"Paint {surface} {name.title()}", "color", surface=surface, hex=hexv))
        reply = f"I can repaint the {surface} in {name.title()}. Apply it?"

    # --- ceiling / floor / wallpaper patterns ---
    if surface == "ceiling" or "ceiling" in text or "cove" in text or "false ceiling" in text:
        for kw, pat in CEILING_PATTERNS.items():
            if kw in text and pat != "none":
                options.append(_opt(len(options) + 1, f"{pat.title()} ceiling design", "pattern", surface="ceiling", pattern=pat))
                reply = reply or f"Here's a {pat} ceiling design for you."
    if surface == "floor" or "floor" in text:
        for kw, pat in FLOOR_PATTERNS.items():
            if kw in text and pat != "none":
                options.append(_opt(len(options) + 1, f"{pat.title()} flooring", "pattern", surface="floor", pattern=pat))
                reply = reply or f"{pat.title()} flooring selected."
    if surface == "wall" or "wall" in text or "paper" in text:
        for kw, pat in WALLPAPERS.items():
            if kw in text and pat != "none":
                options.append(_opt(len(options) + 1, f"{pat.title()} wallpaper", "pattern", surface="wall", pattern=pat))
                reply = reply or f"{pat.title()} wallpaper looks great on walls."

    # --- furniture ---
    furn_query = ""
    for phrase, fid in sorted(FURNITURE_SYNONYMS.items(), key=lambda x: -len(x[0])):
        if phrase in text:
            options.append(_opt(len(options) + 1, f"Place {fid.replace('-', ' ').title()}", "furniture", furniture_id=fid))
            reply = reply or f"I can place a {fid.replace('-', ' ')} in your room."
            furn_query = phrase
            break

    # --- web inspiration ---
    wants_inspiration = bool(re.search(r"\b(idea|ideas|inspiration|inspire|latest|trend|trending|designs?|show|find|search|google|internet)\b", text))
    if wants_inspiration or furn_query or (not options and len(text.split()) >= 2):
        # build a clean query: drop filler words
        query = re.sub(
            r"\b(add|place|put|show|me|find|search|latest|design|designs|idea|ideas|inspiration|for|a|an|the|some|please|can|you|i|want|need|get|make|room|my)\b",
            " ", text,
        ).strip()
        query = re.sub(r"\s+", " ", query) or furn_query or "interior design"
        if furn_query and len(query.split()) < 2:
            query = f"{furn_query} interior design"
        images = _openverse(query + " interior design")
        for i, img in enumerate(images[:4]):
            options.append(_opt(len(options) + 1, img["title"], "image", image_url=img["url"]))
        if images:
            extra = " Also pulled live design ideas from the web below — pick a number to place one as a reference overlay." if options else ""
            reply = reply or f"Here are live design ideas for \"{query}\" from the web — pick a number to place it as a reference overlay."
            if extra:
                reply += extra

    # --- clear/reset intents ---
    if re.search(r"\b(clear|reset|remove all|start over)\b", text):
        options.insert(0, _opt(1, "Clear all paint & furniture", "clear"))
        reply = "Want me to clear everything and start fresh?"

    if not options:
        reply = "I didn't quite catch that. Try something like: 'paint walls sage green', 'add a TV unit', 'cove ceiling', or 'show me modern bedroom ideas'."

    # renumber
    for i, o in enumerate(options, 1):
        o["n"] = i
    return {"reply": reply, "options": options}
