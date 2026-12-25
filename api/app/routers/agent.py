"""AI design assistant: interprets prompts, suggests catalog + web designs."""
import json
import os
import re
import urllib.parse
import urllib.request
from typing import Any

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from ..config import settings

router = APIRouter(prefix="/api/agent", tags=["agent"])

OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://localhost:11434")
OLLAMA_MODEL = os.environ.get("OLLAMA_MODEL", "qwen2.5:3b")
OLLAMA_TIMEOUT = float(os.environ.get("OLLAMA_TIMEOUT", "8"))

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


class GenerateIn(BaseModel):
    prompt: str


VALID_KINDS = {"color", "pattern", "furniture", "image", "clear", "generate"}
VALID_SURFACES = {"wall", "ceiling", "floor"}


def _ollama_interpret(text: str) -> dict | None:
    """Ask the local Ollama model to interpret the design request as JSON."""
    system = (
        "You are the AI design assistant for Sharma Interior, an interior design studio. "
        "For every user request, call the suggest_design_options tool once per suggested action (1-4 total). "
        "Each call's arguments describe ONE option: {\"label\": short name, \"kind\": ..., plus kind-specific fields}. "
        "Kinds:\n"
        '- "color": repaint a surface — include "surface" (wall|ceiling|floor) and "hex" (#RRGGBB). '
        "Suggested palette: #EDE7DC ivory, #C8B59B beige, #B5ABA0 greige, #7A8C78 sage, #495D4D forest, "
        "#8FA3B0 powder blue, #46586B navy, #C69A52 mustard, #B56E52 terracotta, #6E4B35 walnut, #3B3734 charcoal.\n"
        '- "pattern": surface design — include "surface" and "pattern". '
        "Ceiling: cove, coffered, slats, tray. Floor: oak, herringbone, travertine, terrazzo. Wall: stripes, grid, diamonds, botanical, herringbone, trellis.\n"
        '- "furniture": place catalog furniture — include "furniture_id" from: sofa, armchair, coffee-table, bed, dining-table, tv-unit, bookshelf, floor-lamp, plant.\n'
        '- "image": show web design inspiration.\n'
        '- "generate": user wants an AI-generated design image — include "prompt" (English description of the desired room/design).\n'
        '- "clear": reset everything.\n'
        "Map casual language to the closest concrete action (e.g. 'warm cozy colors' -> warm hex like #B56E52 or #C69A52; 'modern' -> suggest a generate option with a detailed prompt). "
        "Never invent hex values outside #RRGGBB format. Understand English and Hinglish."
    )
    tools = [{
        "type": "function",
        "function": {
            "name": "suggest_design_options",
            "description": "Suggest one interior design action for the user's room visualizer",
            "parameters": {
                "type": "object",
                "properties": {
                    "label": {"type": "string"},
                    "kind": {"type": "string", "enum": ["color", "pattern", "furniture", "image", "generate", "clear"]},
                    "surface": {"type": "string", "enum": ["wall", "ceiling", "floor"]},
                    "hex": {"type": "string"},
                    "pattern": {"type": "string"},
                    "furniture_id": {"type": "string"},
                    "prompt": {"type": "string"},
                },
                "required": ["label", "kind"],
            },
        },
    }]
    payload = {
        "model": OLLAMA_MODEL,
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": text},
        ],
        "stream": False,
        "tools": tools,
        "options": {"temperature": 0.3, "num_predict": 800},
    }
    try:
        req = urllib.request.Request(
            f"{OLLAMA_URL}/api/chat",
            data=json.dumps(payload).encode(),
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=OLLAMA_TIMEOUT * 3) as res:
            data = json.loads(res.read().decode())
        msg = data.get("message", {})
        reply = str(msg.get("content") or "").strip()[:600]
        options = []
        for call in msg.get("tool_calls", [])[:5]:
            args = call.get("function", {}).get("arguments", {})
            if isinstance(args, str):
                try:
                    args = json.loads(args)
                except Exception:
                    continue
            kind = args.get("kind")
            if kind not in VALID_KINDS:
                continue
            opt: dict[str, Any] = {"label": str(args.get("label") or kind).strip()[:80] or kind, "kind": kind}
            if kind == "color":
                surf = args.get("surface") if args.get("surface") in VALID_SURFACES else "wall"
                hexv = args.get("hex", "")
                if re.fullmatch(r"#[0-9a-fA-F]{6}", str(hexv)):
                    opt["surface"], opt["hex"] = surf, hexv
                else:
                    continue
            elif kind == "pattern":
                surf = args.get("surface") if args.get("surface") in VALID_SURFACES else "wall"
                opt["surface"], opt["pattern"] = surf, str(args.get("pattern", "none"))[:30]
            elif kind == "furniture":
                fid = str(args.get("furniture_id", ""))
                if fid in {"sofa", "armchair", "coffee-table", "bed", "dining-table", "tv-unit", "bookshelf", "floor-lamp", "plant"}:
                    opt["furniture_id"] = fid
                else:
                    continue
            elif kind == "generate":
                opt["prompt"] = str(args.get("prompt") or args.get("label") or text)[:300]
            options.append(opt)
        if options:
            return {"reply": reply or "Here are some ideas for your room.", "options": options}
    except Exception:
        return None
    return None


@router.post("/chat")
def chat(body: ChatIn):
    text = body.message.lower().strip()

    # Fast path: explicit "generate/create/design an image" requests skip the LLM
    if re.search(r"\b(generate|create|render|imagine|design)\b", text) and re.search(r"\b(image|picture|design|room|interior|bedroom|kitchen|living|office|villa)\b", text):
        prompt = re.sub(
            r"\b(generate|create|render|imagine|design|a|an|the|for|me|please|can|you|i|want|some|image|picture|of|in|style|please)\b",
            " ", text,
        ).strip()
        prompt = re.sub(r"\s+", " ", prompt) or "modern interior design"
        return {
            "reply": f"Generating an AI design for \"{prompt}\" — pick it below or type 1.",
            "options": [{"n": 1, "label": f"AI render: {prompt}", "kind": "generate", "prompt": f"{prompt} interior design"}],
        }

    # Try the local Ollama LLM first for real language understanding
    llm = _ollama_interpret(text)
    if llm is not None:
        options = []
        for o in llm["options"]:
            opt = {"n": len(options) + 1, "label": o["label"], "kind": o["kind"]}
            opt.update({k: v for k, v in o.items() if k not in ("label", "kind")})
            if opt["kind"] == "image":
                imgs = _openverse(opt["label"] + " interior design", per_page=1)
                if imgs:
                    opt["image_url"] = imgs[0]["url"]
                else:
                    continue  # drop image options with no result
            options.append(opt)
        if llm["options"]:
            return {"reply": llm["reply"] or "Here's what I can do with that.", "options": options}
        # LLM answered conversationally with no actions — fall through to rule parser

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


class EditPhotoIn(BaseModel):
    image: str  # base64 (dataURL prefix optional)
    prompt: str


@router.post("/edit-photo")
def edit_photo(body: EditPhotoIn):
    """Edit the user's room photo with Gemini image model (prompt-guided)."""
    if not settings.gemini_api_key:
        raise HTTPException(503, "Image editing is not configured (missing GEMINI_API_KEY).")

    b64 = body.image.split(",", 1)[-1] if "," in body.image else body.image
    prompt = (
        "Edit this interior room photo according to the request. Keep the room layout, camera angle and everything "
        "not mentioned unchanged. Photorealistic result. Request: " + body.prompt[:500]
    )
    payload = {
        "contents": [{
            "parts": [
                {"inline_data": {"mime_type": "image/jpeg", "data": b64}},
                {"text": prompt},
            ]
        }],
        "generationConfig": {"responseModalities": ["IMAGE"]},
    }
    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{settings.gemini_image_model}:generateContent?key={settings.gemini_api_key}"
    )
    try:
        req = urllib.request.Request(url, data=json.dumps(payload).encode(), headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=90) as res:
            data = json.loads(res.read().decode())
    except Exception as exc:
        raise HTTPException(502, f"Gemini image edit failed: {exc}")

    for cand in data.get("candidates", []):
        for part in cand.get("content", {}).get("parts", []):
            inline = part.get("inlineData") or part.get("inline_data")
            if inline and inline.get("data"):
                mime = inline.get("mimeType") or inline.get("mime_type") or "image/jpeg"
                return {"image": f"data:{mime};base64,{inline['data']}"}
    raise HTTPException(502, "Gemini returned no image")


@router.post("/generate")
def generate(body: GenerateIn):
    """Generate an AI interior-design image via Pollinations (free, no key)."""
    prompt = re.sub(r"[^\w\s\-&,.'()]", "", body.prompt)[:300].strip() or "modern interior design"
    url = (
        "https://image.pollinations.ai/prompt/"
        + urllib.parse.quote(f"{prompt}, professional interior design photography, high quality")
        + "?width=1024&height=768&nologo=true&seed="
        + str(abs(hash(prompt)) % 100000)
    )
    return {"url": url, "prompt": prompt}
