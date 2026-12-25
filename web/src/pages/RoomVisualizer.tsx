import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Brush,
  Download,
  Eraser,
  RotateCcw,
  Undo2,
  Upload,
  Wand2,
  SprayCan,
  Trash2,
  Sparkles,
  Send,
} from "lucide-react";
import { api, type AgentOption } from "../lib/api";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { SEO } from "../components/SEO";

type SurfaceKey = "wall" | "ceiling" | "floor";
type ToolMode = "wand" | "brush" | "erase" | "spray";
type BlendMode = "multiply" | "soft-light" | "color";
type CeilingPattern = "none" | "cove" | "coffered" | "slats" | "tray";
type FloorPattern = "none" | "oak" | "herringbone" | "travertine" | "terrazzo";
type WallPattern = "none" | "stripes" | "grid" | "diamonds" | "botanical" | "herringbone" | "trellis";

interface SurfaceState {
  color: string;
  opacity: number;
  blend: BlendMode;
  pattern: CeilingPattern | FloorPattern | WallPattern;
}

interface HistoryEntry {
  surface: SurfaceKey;
  mask: Uint8Array;
}

interface FurnitureItem {
  id: number;
  type: string;
  x: number; // percent
  y: number; // percent
  scale: number;
  img?: string;
  label?: string;
}

const PAINT_SWATCHES = [
  { name: "Alabaster", hex: "#EDE7DC" },
  { name: "Warm Sand", hex: "#C8B59B" },
  { name: "Greige Plaster", hex: "#B5ABA0" },
  { name: "Terracotta", hex: "#B56E52" },
  { name: "Clay Blush", hex: "#C99884" },
  { name: "Sage Olive", hex: "#7A8C78" },
  { name: "Forest Moss", hex: "#495D4D" },
  { name: "Powder Blue", hex: "#8FA3B0" },
  { name: "Slate Navy", hex: "#46586B" },
  { name: "Mustard Ochre", hex: "#C69A52" },
  { name: "Walnut", hex: "#6E4B35" },
  { name: "Charcoal", hex: "#3B3734" },
];

const CEILING_DESIGNS: { id: CeilingPattern; label: string }[] = [
  { id: "none", label: "Plain Paint" },
  { id: "cove", label: "Recessed Cove Glow" },
  { id: "coffered", label: "Coffered Grid" },
  { id: "slats", label: "Walnut Timber Slats" },
  { id: "tray", label: "Tray & Spotlights" },
];

const FLOOR_PATTERNS: { id: FloorPattern; label: string }[] = [
  { id: "none", label: "Plain Tint" },
  { id: "oak", label: "Warm Oak Planks" },
  { id: "herringbone", label: "Herringbone" },
  { id: "travertine", label: "Travertine Tile" },
  { id: "terrazzo", label: "Terrazzo" },
];

const WALLPAPERS: { id: WallPattern; label: string }[] = [
  { id: "none", label: "Plain Paint" },
  { id: "stripes", label: "Classic Stripes" },
  { id: "grid", label: "Geometric Grid" },
  { id: "diamonds", label: "Diamond Lattice" },
  { id: "botanical", label: "Botanical" },
  { id: "herringbone", label: "Herringbone Weave" },
  { id: "trellis", label: "Trellis" },
];

const BRUSH_PRESETS = [
  { label: "S", size: 16 },
  { label: "M", size: 36 },
  { label: "L", size: 64 },
];

const FURNITURE: { id: string; label: string; svg: React.ReactNode }[] = [
  {
    id: "sofa", label: "Sofa",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <rect x="14" y="34" width="16" height="48" rx="7" />
        <rect x="130" y="34" width="16" height="48" rx="7" />
        <rect x="24" y="56" width="112" height="30" rx="8" />
        <rect x="30" y="42" width="52" height="16" rx="5" fill="#4a4239" />
        <rect x="86" y="42" width="52" height="16" rx="5" fill="#4a4239" />
        <line x1="34" y1="86" x2="34" y2="96" strokeWidth="4" />
        <line x1="126" y1="86" x2="126" y2="96" strokeWidth="4" />
      </g>
    ),
  },
  {
    id: "armchair", label: "Armchair",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <rect x="30" y="30" width="14" height="44" rx="6" />
        <rect x="116" y="30" width="14" height="44" rx="6" />
        <rect x="42" y="52" width="76" height="28" rx="8" />
        <rect x="48" y="38" width="64" height="16" rx="5" fill="#4a4239" />
        <line x1="56" y1="80" x2="56" y2="92" strokeWidth="4" />
        <line x1="104" y1="80" x2="104" y2="92" strokeWidth="4" />
      </g>
    ),
  },
  {
    id: "coffee-table", label: "Coffee Table",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <rect x="20" y="38" width="120" height="10" rx="3" />
        <rect x="30" y="48" width="8" height="38" />
        <rect x="122" y="48" width="8" height="38" />
        <rect x="30" y="30" width="26" height="8" rx="2" fill="#4a4239" />
      </g>
    ),
  },
  {
    id: "bed", label: "Bed",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <rect x="10" y="18" width="140" height="16" rx="4" />
        <rect x="10" y="34" width="140" height="56" rx="6" />
        <rect x="20" y="42" width="34" height="18" rx="5" fill="#4a4239" />
        <rect x="60" y="42" width="34" height="18" rx="5" fill="#4a4239" />
        <rect x="100" y="42" width="40" height="30" rx="5" fill="#2f2924" />
        <line x1="24" y1="90" x2="24" y2="100" strokeWidth="4" />
        <line x1="136" y1="90" x2="136" y2="100" strokeWidth="4" />
      </g>
    ),
  },
  {
    id: "dining-table", label: "Dining Table",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <rect x="16" y="44" width="128" height="9" rx="3" />
        <rect x="26" y="53" width="8" height="40" />
        <rect x="126" y="53" width="8" height="40" />
        <rect x="34" y="26" width="26" height="16" rx="4" fill="#4a4239" />
        <rect x="100" y="26" width="26" height="16" rx="4" fill="#4a4239" />
      </g>
    ),
  },
  {
    id: "tv-unit", label: "TV Unit",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <rect x="14" y="46" width="132" height="34" rx="4" />
        <rect x="52" y="28" width="56" height="18" rx="3" fill="#241f1a" />
        <line x1="80" y1="28" x2="80" y2="10" strokeWidth="3" />
        <circle cx="80" cy="9" r="3" fill="#8a7a5c" stroke="none" />
      </g>
    ),
  },
  {
    id: "bookshelf", label: "Bookshelf",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <rect x="34" y="8" width="92" height="104" rx="3" />
        {[34, 62, 90].map((y) => (
          <g key={y}>
            <line x1="34" y1={y} x2="126" y2={y} strokeWidth="3" />
            <rect x="42" y={y + 6} width="10" height="18" fill="#5c4a38" />
            <rect x="56" y={y + 10} width="8" height="14" fill="#46586b" />
            <rect x="68" y={y + 4} width="12" height="20" fill="#7a8c78" />
            <rect x="100" y={y + 8} width="10" height="16" fill="#b56e52" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: "floor-lamp", label: "Floor Lamp",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <line x1="80" y1="46" x2="80" y2="100" strokeWidth="5" />
        <ellipse cx="80" cy="102" rx="22" ry="6" />
        <path d="M58 46 L66 14 L94 14 L102 46 Z" fill="#c9a86a" stroke="#241f1a" />
        <line x1="80" y1="46" x2="80" y2="40" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: "plant", label: "Plant",
    svg: (
      <g fill="#3a332c" stroke="#241f1a" strokeWidth="2">
        <path d="M60 60 Q80 20 100 60 Q80 50 60 60 Z" fill="#4f6b5a" />
        <path d="M50 62 Q45 35 62 28 Q60 48 50 62 Z" fill="#5d7d68" />
        <path d="M110 62 Q115 35 98 28 Q100 48 110 62 Z" fill="#5d7d68" />
        <path d="M80 58 L64 100 L96 100 Z" fill="#8a5b3c" />
      </g>
    ),
  },
];

const SAMPLE_IMAGES = [
  { id: "living", label: "Living Room", src: "/images/interior-design/contemporary-indian-living-room-mid-range.png" },
  { id: "bedroom", label: "Bedroom", src: "/images/interior-design/luxury-master-bedroom-suite-premium.png" },
  { id: "kitchen", label: "Kitchen", src: "/images/modular-kitchen/island-modular-kitchen.png" },
  { id: "office", label: "Office", src: "/images/interior-design/corporate-office-conference-room-mid-range.png" },
];

function getMaskBounds(mask: Uint8Array, w: number, h: number) {
  let minX = w, minY = h, maxX = 0, maxY = 0, any = false;
  for (let y = 0; y < h; y += 2) {
    const row = y * w;
    for (let x = 0; x < w; x += 2) {
      if (mask[row + x] > 0) {
        any = true;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return any ? { minX, minY, maxX, maxY } : null;
}

type Bounds = { minX: number; minY: number; maxX: number; maxY: number };

function drawCeilingPattern(ctx: CanvasRenderingContext2D, pattern: CeilingPattern, b: Bounds) {
  if (pattern === "none") return;
  const bw = Math.max(40, b.maxX - b.minX);
  const bh = Math.max(30, b.maxY - b.minY);
  ctx.save();
  if (pattern === "cove") {
    const padX = Math.round(bw * 0.12);
    const padY = Math.round(bh * 0.22);
    ctx.shadowColor = "rgba(255, 210, 130, 0.95)";
    ctx.shadowBlur = 24;
    ctx.strokeStyle = "rgba(255, 232, 175, 0.92)";
    ctx.lineWidth = Math.max(4, Math.round(bh * 0.04));
    ctx.strokeRect(b.minX + padX, b.minY + padY, bw - padX * 2, bh - padY * 2);
  } else if (pattern === "coffered") {
    ctx.strokeStyle = "rgba(40, 32, 24, 0.42)";
    ctx.lineWidth = Math.max(6, Math.round(bw * 0.015));
    for (let c = 1; c < 4; c++) {
      const x = b.minX + (bw / 4) * c;
      ctx.beginPath(); ctx.moveTo(x, b.minY); ctx.lineTo(x, b.maxY); ctx.stroke();
    }
    for (let r = 1; r < 2; r++) {
      const y = b.minY + (bh / 2) * r;
      ctx.beginPath(); ctx.moveTo(b.minX, y); ctx.lineTo(b.maxX, y); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255, 250, 240, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(b.minX + 6, b.minY + 6, bw - 12, bh - 12);
  } else if (pattern === "slats") {
    const step = Math.max(12, Math.round(bw / 28));
    for (let x = b.minX; x < b.maxX; x += step) {
      ctx.fillStyle = "rgba(92, 60, 38, 0.55)";
      ctx.fillRect(x, b.minY, Math.round(step * 0.58), bh);
      ctx.fillStyle = "rgba(28, 18, 10, 0.35)";
      ctx.fillRect(x + Math.round(step * 0.58), b.minY, Math.max(2, Math.round(step * 0.18)), bh);
    }
  } else if (pattern === "tray") {
    const padX = Math.round(bw * 0.14);
    const padY = Math.round(bh * 0.24);
    ctx.strokeStyle = "rgba(35, 28, 22, 0.35)";
    ctx.lineWidth = 6;
    ctx.strokeRect(b.minX + padX, b.minY + padY, bw - padX * 2, bh - padY * 2);
    for (let i = 0; i < 4; i++) {
      const sx = b.minX + padX + ((bw - padX * 2) / 3) * i;
      const sy = b.minY + Math.round(padY * 0.55);
      const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, 22);
      g.addColorStop(0, "rgba(255, 248, 220, 0.95)");
      g.addColorStop(1, "rgba(255, 230, 170, 0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(sx, sy, 22, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

function drawFloorPattern(ctx: CanvasRenderingContext2D, pattern: FloorPattern, b: Bounds) {
  if (pattern === "none") return;
  ctx.save();
  if (pattern === "oak") {
    const plankH = 26;
    ctx.strokeStyle = "rgba(70, 48, 28, 0.28)";
    ctx.lineWidth = 1.5;
    for (let y = b.minY; y < b.maxY; y += plankH) {
      ctx.beginPath(); ctx.moveTo(b.minX, y); ctx.lineTo(b.maxX, y); ctx.stroke();
      const offset = ((y / plankH) % 2) * 55;
      for (let x = b.minX + offset; x < b.maxX; x += 110) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + plankH); ctx.stroke();
      }
    }
  } else if (pattern === "herringbone") {
    ctx.strokeStyle = "rgba(75, 50, 28, 0.28)";
    ctx.lineWidth = 1.5;
    for (let x = b.minX - b.maxY; x < b.maxX + b.maxY; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, b.minY); ctx.lineTo(x + (b.maxY - b.minY) * 0.6, b.maxY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, b.minY); ctx.lineTo(x - (b.maxY - b.minY) * 0.6, b.maxY); ctx.stroke();
    }
  } else if (pattern === "travertine") {
    const tileW = 86, tileH = 48;
    ctx.strokeStyle = "rgba(90, 80, 68, 0.25)";
    ctx.lineWidth = 1.5;
    for (let y = b.minY; y < b.maxY; y += tileH) {
      ctx.beginPath(); ctx.moveTo(b.minX, y); ctx.lineTo(b.maxX, y); ctx.stroke();
      const off = (Math.round((y - b.minY) / tileH) % 2) * (tileW / 2);
      for (let x = b.minX + off; x < b.maxX; x += tileW) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + tileH); ctx.stroke();
      }
    }
  } else if (pattern === "terrazzo") {
    const dots = ["#6E655E", "#A46F47", "#DCD4C7", "#4D5D52"];
    let seed = 42;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = dots[i % dots.length];
      const x = b.minX + rand() * (b.maxX - b.minX);
      const y = b.minY + rand() * (b.maxY - b.minY);
      const s = 2 + rand() * 5;
      ctx.fillRect(x, y, s, s * 0.8);
    }
  }
  ctx.restore();
}

function drawWallpaper(ctx: CanvasRenderingContext2D, pattern: WallPattern, b: Bounds) {
  if (pattern === "none") return;
  const bw = Math.max(40, b.maxX - b.minX);
  const bh = Math.max(30, b.maxY - b.minY);
  ctx.save();
  ctx.strokeStyle = "rgba(50, 40, 30, 0.3)";
  ctx.fillStyle = "rgba(50, 40, 30, 0.3)";
  ctx.lineWidth = 1.5;

  if (pattern === "stripes") {
    const step = Math.max(14, Math.round(bw / 18));
    for (let x = b.minX; x < b.maxX; x += step) {
      ctx.beginPath(); ctx.moveTo(x, b.minY); ctx.lineTo(x, b.maxY); ctx.stroke();
    }
  } else if (pattern === "grid") {
    const gx = Math.max(30, Math.round(bw / 8));
    const gy = Math.max(30, Math.round(bh / 6));
    for (let x = b.minX; x <= b.maxX; x += gx) {
      ctx.beginPath(); ctx.moveTo(x, b.minY); ctx.lineTo(x, b.maxY); ctx.stroke();
    }
    for (let y = b.minY; y <= b.maxY; y += gy) {
      ctx.beginPath(); ctx.moveTo(b.minX, y); ctx.lineTo(b.maxX, y); ctx.stroke();
    }
  } else if (pattern === "diamonds") {
    const s = Math.max(24, Math.round(bw / 12));
    for (let y = b.minY; y < b.maxY + s; y += s / 2) {
      for (let x = b.minX; x < b.maxX + s; x += s) {
        ctx.beginPath();
        ctx.moveTo(x + s / 2, y);
        ctx.lineTo(x + s, y + s / 2);
        ctx.lineTo(x + s / 2, y + s);
        ctx.lineTo(x, y + s / 2);
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (pattern === "botanical") {
    let seed = 7;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    for (let i = 0; i < 60; i++) {
      const x = b.minX + rand() * bw;
      const y = b.minY + rand() * bh;
      const r = 3 + rand() * 5;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, y + r); ctx.lineTo(x, y + r + 10); ctx.stroke();
    }
  } else if (pattern === "herringbone") {
    const s = Math.max(16, Math.round(bw / 16));
    for (let y = b.minY - s; y < b.maxY + s; y += s / 2) {
      for (let x = b.minX - s; x < b.maxX + s; x += s) {
        const off = ((x + y) / s) % 2 === 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + s * 0.7 * off, y + s * 0.7);
        ctx.lineTo(x, y + s * 1.4);
        ctx.stroke();
      }
    }
  } else if (pattern === "trellis") {
    const s = Math.max(28, Math.round(bw / 10));
    for (let y = b.minY; y < b.maxY + s; y += s) {
      for (let x = b.minX; x < b.maxX + s; x += s) {
        ctx.beginPath();
        ctx.moveTo(x, y + s / 2); ctx.lineTo(x + s / 2, y); ctx.lineTo(x + s, y + s / 2); ctx.lineTo(x + s / 2, y + s);
        ctx.closePath(); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + s / 2, y + s / 2, s * 0.14, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }
  ctx.restore();
}

export default function RoomVisualizer() {
  const navigate = useNavigate();
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const baseCanvasRef = useRef<HTMLCanvasElement>(document.createElement("canvas"));
  const layerCanvasRef = useRef<HTMLCanvasElement>(document.createElement("canvas"));
  const outCanvasRef = useRef<HTMLCanvasElement>(document.createElement("canvas"));
  const basePixelsRef = useRef<Uint8ClampedArray | null>(null);
  const dimsRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const masksRef = useRef<Record<SurfaceKey, Uint8Array | null>>({ wall: null, ceiling: null, floor: null });
  const historyRef = useRef<HistoryEntry[]>([]);
  const drawingRef = useRef(false);
  const dragRef = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const furnitureIdRef = useRef(1);

  const [hasImage, setHasImage] = useState(false);
  const [activeSurface, setActiveSurface] = useState<SurfaceKey>("wall");
  const [tool, setTool] = useState<ToolMode>("brush");
  const [tolerance, setTolerance] = useState(34);
  const [brushSize, setBrushSize] = useState(36);
  const [softEdge, setSoftEdge] = useState(true);
  const [compare, setCompare] = useState(false);
  const [splitPct, setSplitPct] = useState(50);
  const [statusMsg, setStatusMsg] = useState("Pick a sample room or upload your own photo to start.");
  const [furniture, setFurniture] = useState<FurnitureItem[]>([]);
  const [selFurniture, setSelFurniture] = useState<number | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatBusy, setChatBusy] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "agent"; text: string; options?: AgentOption[] }[]>([
    { role: "agent", text: "Hi! I'm your AI design assistant. Try \"add a tv unit\", \"paint walls sage green\", \"generate a modern bedroom\" — or say \"edit my room: make walls warm beige\" to AI-edit your actual photo." },
  ]);
  const lastOptionsRef = useRef<AgentOption[]>([]);

  const [surfaces, setSurfaces] = useState<Record<SurfaceKey, SurfaceState>>({
    wall: { color: "#C8B59B", opacity: 0.72, blend: "multiply", pattern: "none" },
    ceiling: { color: "#EDE7DC", opacity: 0.75, blend: "multiply", pattern: "none" },
    floor: { color: "#B89B78", opacity: 0.65, blend: "multiply", pattern: "none" },
  });

  const renderComposite = (nextSurfaces = surfaces, nextCompare = compare, nextSplit = splitPct) => {
    const canvas = canvasRef.current;
    const { w, h } = dimsRef.current;
    if (!canvas || !w || !h) return;
    const ctx = canvas.getContext("2d");
    const outCtx = outCanvasRef.current.getContext("2d");
    const layerCtx = layerCanvasRef.current.getContext("2d");
    if (!ctx || !outCtx || !layerCtx) return;

    outCtx.clearRect(0, 0, w, h);
    outCtx.drawImage(baseCanvasRef.current, 0, 0);

    (["wall", "ceiling", "floor"] as SurfaceKey[]).forEach((key) => {
      const mask = masksRef.current[key];
      const surf = nextSurfaces[key];
      if (!mask) return;
      const bounds = getMaskBounds(mask, w, h);
      if (!bounds) return;

      const imgData = layerCtx.createImageData(w, h);
      const d = imgData.data;
      const hex = surf.color.replace("#", "");
      const r = parseInt(hex.slice(0, 2), 16) || 200;
      const g = parseInt(hex.slice(2, 4), 16) || 180;
      const b = parseInt(hex.slice(4, 6), 16) || 155;
      const alpha = Math.round(surf.opacity * 255);

      // masks now store coverage 0-255 (soft brush edges)
      for (let i = 0; i < w * h; i++) {
        const cov = mask[i];
        if (cov > 0) {
          const p = i * 4;
          d[p] = r; d[p + 1] = g; d[p + 2] = b; d[p + 3] = Math.round(alpha * (cov / 255));
        }
      }
      layerCtx.putImageData(imgData, 0, 0);

      outCtx.save();
      outCtx.globalCompositeOperation = surf.blend;
      outCtx.drawImage(layerCanvasRef.current, 0, 0);
      outCtx.restore();

      if (surf.pattern !== "none") {
        const patCanvas = document.createElement("canvas");
        patCanvas.width = w;
        patCanvas.height = h;
        const pCtx = patCanvas.getContext("2d");
        if (pCtx) {
          if (key === "ceiling") drawCeilingPattern(pCtx, surf.pattern as CeilingPattern, bounds);
          else if (key === "floor") drawFloorPattern(pCtx, surf.pattern as FloorPattern, bounds);
          else drawWallpaper(pCtx, surf.pattern as WallPattern, bounds);
          const pImg = pCtx.getImageData(0, 0, w, h);
          for (let i = 0; i < w * h; i++) {
            if (mask[i] < 128) pImg.data[i * 4 + 3] = 0;
          }
          pCtx.putImageData(pImg, 0, 0);
          outCtx.drawImage(patCanvas, 0, 0);
        }
      }
    });

    ctx.clearRect(0, 0, w, h);
    if (nextCompare) {
      const splitX = Math.round((nextSplit / 100) * w);
      ctx.drawImage(baseCanvasRef.current, 0, 0);
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, w - splitX, h);
      ctx.clip();
      ctx.drawImage(outCanvasRef.current, 0, 0);
      ctx.restore();
    } else {
      ctx.drawImage(outCanvasRef.current, 0, 0);
    }
  };

  const loadImageSrc = (src: string, label?: string) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 920;
      const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      dimsRef.current = { w, h };

      [canvasRef.current, baseCanvasRef.current, layerCanvasRef.current, outCanvasRef.current].forEach((c) => {
        if (c) { c.width = w; c.height = h; }
      });

      const baseCtx = baseCanvasRef.current.getContext("2d", { willReadFrequently: true });
      if (!baseCtx) return;
      baseCtx.drawImage(img, 0, 0, w, h);
      basePixelsRef.current = baseCtx.getImageData(0, 0, w, h).data;
      masksRef.current = {
        wall: new Uint8Array(w * h),
        ceiling: new Uint8Array(w * h),
        floor: new Uint8Array(w * h),
      };
      historyRef.current = [];
      setHasImage(true);
      setStatusMsg(label ? `Loaded "${label}". Click any wall, ceiling, or floor.` : "Photo loaded! Click any surface to select it.");
      renderComposite();
    };
    img.src = src;
  };

  useEffect(() => {
    loadImageSrc(SAMPLE_IMAGES[0].src, SAMPLE_IMAGES[0].label);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    renderComposite(surfaces, compare, splitPct);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [surfaces, compare, splitPct]);

  const pushHistory = (surface: SurfaceKey) => {
    const cur = masksRef.current[surface];
    if (!cur) return;
    historyRef.current.push({ surface, mask: new Uint8Array(cur) });
    if (historyRef.current.length > 20) historyRef.current.shift();
  };

  const floodSelect = (startX: number, startY: number) => {
    const pixels = basePixelsRef.current;
    const mask = masksRef.current[activeSurface];
    const { w, h } = dimsRef.current;
    if (!pixels || !mask || !w || !h) return;

    pushHistory(activeSurface);
    const x0 = Math.max(0, Math.min(w - 1, Math.round(startX)));
    const y0 = Math.max(0, Math.min(h - 1, Math.round(startY)));
    const i0 = (y0 * w + x0) * 4;
    const sr = pixels[i0], sg = pixels[i0 + 1], sb = pixels[i0 + 2];
    const tolSq = tolerance * tolerance * 3;
    const visited = new Uint8Array(w * h);
    const stack = [y0 * w + x0];
    visited[y0 * w + x0] = 1;
    let filled = 0;

    while (stack.length) {
      const idx = stack.pop()!;
      const p = idx * 4;
      const dr = pixels[p] - sr;
      const dg = pixels[p + 1] - sg;
      const db = pixels[p + 2] - sb;
      if (dr * dr + dg * dg + db * db <= tolSq) {
        mask[idx] = 255;
        filled++;
        const cx = idx % w;
        const cy = (idx - cx) / w;
        if (cx > 0 && !visited[idx - 1]) { visited[idx - 1] = 1; stack.push(idx - 1); }
        if (cx < w - 1 && !visited[idx + 1]) { visited[idx + 1] = 1; stack.push(idx + 1); }
        if (cy > 0 && !visited[idx - w]) { visited[idx - w] = 1; stack.push(idx - w); }
        if (cy < h - 1 && !visited[idx + w]) { visited[idx + w] = 1; stack.push(idx + w); }
      }
    }
    setStatusMsg(`Selected ${activeSurface} (${Math.round((filled / (w * h)) * 100)}% of photo).`);
    renderComposite();
  };

  const stamp = (mask: Uint8Array, cx: number, cy: number, r: number, value: number, w: number, h: number) => {
    for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(h - 1, Math.ceil(cy + r)); y++) {
      for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(w - 1, Math.ceil(cx + r)); x++) {
        const d = Math.hypot(x - cx, y - cy);
        if (d <= r) {
          const idx = y * w + x;
          if (value === 0) {
            mask[idx] = 0;
          } else {
            const falloff = softEdge ? Math.max(0, 1 - d / r) : 1;
            const v = Math.round(value * Math.max(falloff, 0.15));
            if (v > mask[idx]) mask[idx] = v;
          }
        }
      }
    }
  };

  const paintBrush = (cx: number, cy: number, erase: boolean, spray: boolean) => {
    const mask = masksRef.current[activeSurface];
    const { w, h } = dimsRef.current;
    if (!mask || !w || !h) return;
    const r = Math.round(brushSize / 2);
    const val = erase ? 0 : 255;
    if (spray) {
      // spray: ~140 droplets inside radius, each a tiny stamp
      let seed = Date.now() % 2147483647;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      for (let i = 0; i < 140; i++) {
        const a = rand() * Math.PI * 2;
        const d = Math.sqrt(rand()) * r;
        stamp(mask, cx + Math.cos(a) * d, cy + Math.sin(a) * d, Math.max(1.5, r * 0.12), val, w, h);
      }
    } else {
      stamp(mask, cx, cy, r, val, w, h);
    }
    renderComposite();
  };

  const getCoords = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const updateSurface = (patch: Partial<SurfaceState>) =>
    setSurfaces((prev) => ({ ...prev, [activeSurface]: { ...prev[activeSurface], ...patch } }));

  const autoBand = (surface: SurfaceKey, y0: number, y1: number) => {
    const mask = masksRef.current[surface];
    const { w } = dimsRef.current;
    if (!mask || !w) return;
    pushHistory(surface);
    for (let y = y0; y < y1; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) mask[row + x] = 255;
    }
    renderComposite();
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") loadImageSrc(ev.target.result, file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleUndo = () => {
    const last = historyRef.current.pop();
    if (!last) return;
    masksRef.current[last.surface] = last.mask;
    renderComposite();
    setStatusMsg("Undid last selection.");
  };

  const handleReset = () => {
    const { w, h } = dimsRef.current;
    masksRef.current = {
      wall: new Uint8Array(w * h),
      ceiling: new Uint8Array(w * h),
      floor: new Uint8Array(w * h),
    };
    historyRef.current = [];
    setFurniture([]);
    setSelFurniture(null);
    setSurfaces((prev) => ({
      ...prev,
      wall: { ...prev.wall, pattern: "none" },
      ceiling: { ...prev.ceiling, pattern: "none" },
      floor: { ...prev.floor, pattern: "none" },
    }));
    renderComposite();
  };

  const handleDownload = () => {
    const a = document.createElement("a");
    a.download = "sharma_interior_room_design.png";
    a.href = outCanvasRef.current.toDataURL("image/png");
    a.click();
  };

  const handleAttach = () => {
    const furnList = furniture.map((f) => `${f.label ?? FURNITURE.find((d) => d.id === f.type)?.label ?? f.type}@${Math.round(f.x)}%,${Math.round(f.y)}%`).join("; ");
    const summary = `Room Visualizer Spec — Walls: ${surfaces.wall.color} (${Math.round(surfaces.wall.opacity * 100)}%) ${surfaces.wall.pattern !== "none" ? `+ ${surfaces.wall.pattern} wallpaper` : ""}, Ceiling: ${surfaces.ceiling.color} + ${surfaces.ceiling.pattern}, Floor: ${surfaces.floor.color} + ${surfaces.floor.pattern}.${furnList ? ` Furniture: ${furnList}.` : ""}`;
    sessionStorage.setItem(
      "sharma_room_design",
      JSON.stringify({
        ceiling: surfaces.ceiling.color,
        floor: surfaces.floor.color,
        backWall: surfaces.wall.color,
        sideWall: surfaces.wall.color,
        wallTexture: surfaces.wall.pattern !== "none" ? `${surfaces.wall.pattern} wallpaper` : "custom paint",
        ceilingStyle: surfaces.ceiling.pattern,
        floorMat: surfaces.floor.pattern,
        hasPhoto: hasImage,
        summary,
      })
    );
    navigate("/contact");
  };

  const placeFurniture = (type: string, img?: string, label?: string) => {
    const id = furnitureIdRef.current++;
    setFurniture((f) => [...f, { id, type, x: 30 + Math.random() * 30, y: 55 + Math.random() * 20, scale: img ? 0.9 : 1, img, label }]);
    setSelFurniture(id);
  };

  const addFurniture = (type: string) => placeFurniture(type);

  const applyOption = (opt: AgentOption) => {
    if (opt.kind === "color" && opt.surface && opt.hex) {
      const s = opt.surface as SurfaceKey;
      setSurfaces((prev) => ({ ...prev, [s]: { ...prev[s], color: opt.hex! } }));
      setStatusMsg(`AI applied ${opt.hex} to ${s}.`);
    } else if (opt.kind === "pattern" && opt.surface && opt.pattern) {
      const s = opt.surface as SurfaceKey;
      const mask = masksRef.current[s];
      if (mask && !getMaskBounds(mask, dimsRef.current.w, dimsRef.current.h)) {
        if (s === "ceiling") autoBand("ceiling", 0, Math.round(dimsRef.current.h * 0.24));
        else if (s === "floor") autoBand("floor", Math.round(dimsRef.current.h * 0.72), dimsRef.current.h);
        else autoBand("wall", Math.round(dimsRef.current.h * 0.2), Math.round(dimsRef.current.h * 0.72));
      }
      setSurfaces((prev) => ({ ...prev, [s]: { ...prev[s], pattern: opt.pattern! } }));
      setStatusMsg(`AI applied ${opt.pattern} to ${s}.`);
    } else if (opt.kind === "furniture" && opt.furniture_id) {
      placeFurniture(opt.furniture_id);
      setStatusMsg(`AI placed ${opt.furniture_id.replace("-", " ")}. Drag it to position.`);
    } else if (opt.kind === "image" && opt.image_url) {
      placeFurniture("web-design", opt.image_url, opt.label);
      setStatusMsg("AI placed the design as a movable overlay — drag & resize to fit.");
    } else if (opt.kind === "generate") {
      const prompt = opt.prompt || opt.label;
      setMessages((m) => [...m, { role: "agent", text: `Generating an AI design for "${prompt}"…` }]);
      api.generateDesignImage(prompt)
        .then((res) => {
          placeFurniture("ai-generated", res.url, prompt.slice(0, 40));
          setStatusMsg("AI generated your design — drag & resize it onto the room.");
          setMessages((m) => [...m, { role: "agent", text: `Here's your AI-generated design for "${prompt}" — placed as a movable overlay.` }]);
        })
        .catch(() => {
          setMessages((m) => [...m, { role: "agent", text: "Image generation failed — try again in a moment." }]);
        });
      return;
    } else if (opt.kind === "clear") {
      handleReset();
      setStatusMsg("AI cleared the canvas.");
    }
    setMessages((m) => [...m, { role: "agent", text: `Done — applied **${opt.label}**.` }]);
  };

  const doPhotoEdit = async (prompt: string) => {
    setChatBusy(true);
    try {
      // send the current composite (photo + repaints) so edits build on the design
      const dataUrl = outCanvasRef.current.toDataURL("image/jpeg", 0.85);
      const res = await api.editRoomPhoto(dataUrl, prompt);
      loadImageSrc(res.image, "AI-edited room");
      setMessages((m) => [...m, { role: "agent", text: "Done — here's your AI-edited room. Keep chatting to refine it, or use the brushes for touch-ups." }]);
    } catch {
      setMessages((m) => [...m, { role: "agent", text: "Photo editing failed — the AI image service may be unavailable. Try again." }]);
    } finally {
      setChatBusy(false);
    }
  };

  const sendChat = async () => {
    const text = chatInput.trim();
    if (!text || chatBusy) return;
    setChatInput("");
    // photo-edit intent: "edit my room", "change the walls to blue", "retouch this photo"
    if (/\b(edit|retouch|photoshop|modify|change|transform)\b/.test(text) && /\b(photo|image|picture|room|wall|walls|ceiling|floor|kitchen|bedroom)\b/.test(text)) {
      setMessages((m) => [...m, { role: "user", text }]);
      await doPhotoEdit(text);
      return;
    }
    // numeric shortcut: pick from last options
    const num = parseInt(text, 10);
    if (/^\d+$/.test(text) && lastOptionsRef.current.length >= num && num >= 1) {
      const opt = lastOptionsRef.current[num - 1];
      setMessages((m) => [...m, { role: "user", text }]);
      applyOption(opt);
      return;
    }
    setMessages((m) => [...m, { role: "user", text }]);
    setChatBusy(true);
    try {
      const res = await api.chatAgent(text);
      lastOptionsRef.current = res.options;
      setMessages((m) => [...m, { role: "agent", text: res.reply, options: res.options.length ? res.options : undefined }]);
    } catch {
      setMessages((m) => [...m, { role: "agent", text: "Sorry, the design agent is unreachable right now. Try again in a moment." }]);
    } finally {
      setChatBusy(false);
    }
  };

  const moveFurniture = (id: number, x: number, y: number) =>
    setFurniture((f) => f.map((it) => (it.id === id ? { ...it, x: Math.min(95, Math.max(2, x)), y: Math.min(95, Math.max(2, y)) } : it)));

  const onFurniturePointerDown = (e: React.PointerEvent, id: number) => {
    e.stopPropagation();
    setSelFurniture(id);
    const wrap = canvasWrapRef.current;
    const item = furniture.find((f) => f.id === id);
    if (!wrap || !item) return;
    const rect = wrap.getBoundingClientRect();
    dragRef.current = {
      id,
      dx: ((e.clientX - rect.left) / rect.width) * 100 - item.x,
      dy: ((e.clientY - rect.top) / rect.height) * 100 - item.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onFurniturePointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    const wrap = canvasWrapRef.current;
    if (!drag || !wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100 - drag.dx;
    const y = ((e.clientY - rect.top) / rect.height) * 100 - drag.dy;
    moveFurniture(drag.id, x, y);
  };

  const onFurniturePointerUp = () => { dragRef.current = null; };

  const active = surfaces[activeSurface];

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <SEO
        title="Room Visualizer Guwahati — Preview Paint, Wallpaper & Furniture Designs Online | Sharma Interior"
        description="Upload your room photo and preview paint colors, wallpaper, false ceiling designs, flooring and furniture placements instantly — free tool by Sharma Interior, Guwahati."
        path="/room-visualizer"
      />
      <SectionHeading
        eyebrow="Interactive Room Studio"
        title={<>Paint your room. <span className="gold-text italic">See it first.</span></>}
        subtitle="Upload a photo of your room, click any wall, ceiling or floor to select it, then repaint, wallpaper and restyle — live."
      />

      <Reveal className="mt-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <p className="text-sm text-sand/70">{statusMsg}</p>
          <div className="flex flex-wrap gap-2">
            <label className="cursor-pointer px-4 py-2 rounded-xl bg-gold text-ink text-sm font-semibold flex items-center gap-1.5 hover:bg-gold-light transition-colors">
              <Upload className="w-4 h-4" /> Upload Photo
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
            <button onClick={handleUndo} className="px-3.5 py-2 rounded-xl border border-white/10 bg-coal/60 text-sm font-medium flex items-center gap-1.5 text-cream/80 hover:border-gold/50 transition-colors">
              <Undo2 className="w-4 h-4" /> Undo
            </button>
            <button onClick={handleReset} className="px-3.5 py-2 rounded-xl border border-white/10 bg-coal/60 text-sm font-medium flex items-center gap-1.5 text-cream/80 hover:border-gold/50 transition-colors">
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
            <button onClick={handleDownload} className="px-4 py-2 rounded-xl bg-cream text-ink text-sm font-semibold flex items-center gap-1.5 hover:bg-white transition-colors">
              <Download className="w-4 h-4" /> Save PNG
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          {SAMPLE_IMAGES.map((s) => (
            <button key={s.id} onClick={() => loadImageSrc(s.src, s.label)} className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-coal/50 text-xs font-medium whitespace-nowrap text-cream/80 hover:border-gold/50 transition-colors">
              <img src={s.src} alt={s.label} className="w-8 h-6 rounded object-cover" />
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* canvas + furniture overlay */}
          <div className="lg:col-span-8 space-y-3">
            <div ref={canvasWrapRef} className="relative bg-ink/40 rounded-3xl border border-white/10 overflow-hidden select-none">
              <canvas
                ref={canvasRef}
                className="w-full h-auto block cursor-crosshair max-h-[600px] object-contain"
                onMouseDown={(e) => {
                  const pt = getCoords(e.clientX, e.clientY);
                  if (tool === "wand") {
                    pushHistory(activeSurface);
                    floodSelect(pt.x, pt.y);
                  } else {
                    pushHistory(activeSurface);
                    drawingRef.current = true;
                    paintBrush(pt.x, pt.y, tool === "erase", tool === "spray");
                  }
                }}
                onMouseMove={(e) => {
                  if (dragRef.current) return;
                  if (!drawingRef.current || tool === "wand") return;
                  const pt = getCoords(e.clientX, e.clientY);
                  paintBrush(pt.x, pt.y, tool === "erase", tool === "spray");
                }}
                onMouseUp={() => { drawingRef.current = false; }}
                onMouseLeave={() => { drawingRef.current = false; }}
              />
              {/* furniture overlay */}
              {furniture.map((f) => {
                const def = FURNITURE.find((d) => d.id === f.type);
                if (!def && !f.img) return null;
                return (
                  <div
                    key={f.id}
                    onPointerDown={(e) => onFurniturePointerDown(e, f.id)}
                    onPointerMove={onFurniturePointerMove}
                    onPointerUp={onFurniturePointerUp}
                    className="absolute cursor-grab active:cursor-grabbing touch-none"
                    style={{
                      left: `${f.x}%`,
                      top: `${f.y}%`,
                      width: `${f.scale * 22}%`,
                      transform: "translate(-50%, -50%)",
                      zIndex: selFurniture === f.id ? 20 : 10,
                    }}
                  >
                    {f.img ? (
                      <img src={f.img} alt={f.label ?? "design"} className="w-full h-auto rounded-lg drop-shadow-lg pointer-events-none bg-ink/30" draggable={false} />
                    ) : (
                      <svg viewBox="0 0 160 112" className="w-full h-auto drop-shadow-lg pointer-events-none">
                        {def!.svg}
                      </svg>
                    )}
                    {selFurniture === f.id && (
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-ink/90 border border-gold/50 rounded-lg px-2 py-1 pointer-events-auto" onPointerDown={(e) => e.stopPropagation()}>
                        <button onClick={() => setFurniture((fs) => fs.map((it) => it.id === f.id ? { ...it, scale: Math.max(0.4, it.scale - 0.15) } : it))} className="text-gold text-xs px-1 font-bold">−</button>
                        <span className="text-[10px] text-cream/70 w-8 text-center">{Math.round(f.scale * 100)}%</span>
                        <button onClick={() => setFurniture((fs) => fs.map((it) => it.id === f.id ? { ...it, scale: Math.min(2.5, it.scale + 0.15) } : it))} className="text-gold text-xs px-1 font-bold">+</button>
                        <button onClick={() => { setFurniture((fs) => fs.filter((it) => it.id !== f.id)); setSelFurniture(null); }} className="text-red-400 text-xs px-1"><Trash2 size={12} /></button>
                      </div>
                    )}
                  </div>
                );
              })}
              {compare && (
                <div className="absolute top-0 bottom-0 w-0.5 bg-gold shadow pointer-events-none" style={{ left: `${splitPct}%` }} />
              )}

              {/* AI agent panel */}
              <button
                onClick={() => setChatOpen((o) => !o)}
                className="absolute bottom-4 right-4 z-30 flex items-center gap-2 px-4 py-2.5 rounded-full bg-gold text-ink text-sm font-semibold shadow-lg hover:bg-gold-light transition-colors"
              >
                <Sparkles size={16} /> AI Designer
              </button>
              {chatOpen && (
                <div className="absolute bottom-16 right-4 z-30 w-[340px] max-w-[calc(100%-2rem)] rounded-2xl border border-gold/30 bg-ink/95 backdrop-blur-md shadow-2xl flex flex-col overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                    <p className="text-sm font-semibold text-gold flex items-center gap-2"><Sparkles size={15} /> AI Design Agent</p>
                    <button onClick={() => setChatOpen(false)} className="text-sand/50 hover:text-cream text-lg leading-none">×</button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-3 space-y-3 max-h-[320px] min-h-[200px]">
                    {messages.map((m, i) => (
                      <div key={i} className={m.role === "user" ? "text-right" : ""}>
                        <div className={`inline-block max-w-[90%] rounded-xl px-3 py-2 text-xs leading-relaxed text-left ${m.role === "user" ? "bg-gold/15 text-cream" : "bg-white/5 text-sand/85"}`}>
                          {m.text}
                        </div>
                        {m.options && m.options.length > 0 && (
                          <div className="mt-1.5 space-y-1">
                            {m.options.map((o) => (
                              <button
                                key={o.n}
                                onClick={() => { applyOption(o); }}
                                className="block w-full text-left text-[11px] px-2.5 py-1.5 rounded-lg border border-white/10 bg-ink/60 text-cream/85 hover:border-gold/50 hover:text-gold transition-colors"
                              >
                                <span className="text-gold font-bold mr-1.5">{o.n}.</span>{o.label}
                              </button>
                            ))}
                            <p className="text-[10px] text-sand/40 pt-0.5">…or just type the number.</p>
                          </div>
                        )}
                      </div>
                    ))}
                    {chatBusy && <p className="text-[11px] text-sand/50 animate-pulse">Thinking…</p>}
                  </div>
                  <div className="p-2.5 border-t border-white/10 flex gap-2">
                    <input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendChat()}
                      placeholder='Try "add a tv unit", "1", or "edit my room…"'
                      className="flex-1 bg-ink/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-cream placeholder:text-sand/40 focus:outline-none focus:border-gold/50"
                    />
                    <button onClick={sendChat} disabled={chatBusy} className="px-3 py-2 rounded-lg bg-gold text-ink hover:bg-gold-light transition-colors disabled:opacity-50">
                      <Send size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="bg-coal/50 rounded-2xl border border-white/10 px-4 py-3 flex items-center gap-4">
              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer text-cream/80">
                <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} className="accent-gold" />
                Before / After Split
              </label>
              {compare && (
                <input type="range" min={5} max={95} value={splitPct} onChange={(e) => setSplitPct(Number(e.target.value))} className="w-40 accent-gold" />
              )}
              {furniture.length > 0 && (
                <span className="ml-auto text-[11px] text-sand/50">{furniture.length} furniture piece{furniture.length > 1 ? "s" : ""} — drag to move, click to resize</span>
              )}
            </div>
          </div>

          {/* controls */}
          <aside className="lg:col-span-4 bg-coal/50 rounded-3xl border border-white/10 p-5 space-y-5 self-start max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-3 gap-1.5 bg-ink/60 p-1 rounded-xl">
              {(["wall", "ceiling", "floor"] as SurfaceKey[]).map((k) => (
                <button key={k} onClick={() => setActiveSurface(k)} className={`py-2 rounded-lg text-xs font-semibold capitalize transition-colors ${activeSurface === k ? "bg-gold text-ink" : "text-sand/60 hover:text-cream"}`}>
                  {k}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {([
                { id: "wand", label: "Smart Click", Icon: Wand2 },
                { id: "brush", label: "Brush", Icon: Brush },
                { id: "spray", label: "Spray", Icon: SprayCan },
                { id: "erase", label: "Erase", Icon: Eraser },
              ] as const).map(({ id, label, Icon }) => (
                <button key={id} onClick={() => setTool(id)} className={`py-2 rounded-xl border text-[11px] font-semibold flex flex-col items-center gap-1 transition-all ${tool === id ? "bg-gold text-ink border-gold" : "border-white/10 text-sand/70 hover:border-gold/40"}`}>
                  <Icon className="w-4 h-4" /> {label}
                </button>
              ))}
            </div>

            {tool === "wand" ? (
              <label className="block text-xs space-y-1 text-sand/70">
                <span className="flex justify-between"><span>Color Sensitivity</span><strong className="text-cream">{tolerance}</strong></span>
                <input type="range" min={10} max={90} value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} className="w-full accent-gold" />
              </label>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-sand/70">Brush Size</span>
                  <div className="flex gap-1">
                    {BRUSH_PRESETS.map((p) => (
                      <button key={p.label} onClick={() => setBrushSize(p.size)}
                        className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${brushSize === p.size ? "bg-gold text-ink" : "bg-ink/60 border border-white/10 text-sand/70"}`}>
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input type="range" min={8} max={120} value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))} className="w-full accent-gold" />
                <label className="flex items-center gap-2 text-xs text-sand/70 cursor-pointer">
                  <input type="checkbox" checked={softEdge} onChange={(e) => setSoftEdge(e.target.checked)} className="accent-gold" />
                  Soft edge (feathered)
                </label>
              </div>
            )}

            <div className="space-y-2.5 pt-3 border-t border-white/10">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold uppercase tracking-wider text-sand/60">Paint Color</span>
                <input type="color" value={active.color} onChange={(e) => updateSurface({ color: e.target.value })} className="w-7 h-7 rounded border border-white/20 bg-transparent" />
              </div>
              <div className="grid grid-cols-6 gap-2">
                {PAINT_SWATCHES.map((s) => (
                  <button key={s.hex} title={s.name} onClick={() => updateSurface({ color: s.hex })} className={`aspect-square rounded-lg border-2 transition-transform hover:scale-110 ${active.color.toLowerCase() === s.hex.toLowerCase() ? "border-gold" : "border-white/15"}`} style={{ background: s.hex }} />
                ))}
              </div>
              <label className="block text-xs space-y-1 text-sand/70">
                <span className="flex justify-between"><span>Intensity</span><strong className="text-cream">{Math.round(active.opacity * 100)}%</strong></span>
                <input type="range" min={15} max={100} value={Math.round(active.opacity * 100)} onChange={(e) => updateSurface({ opacity: Number(e.target.value) / 100 })} className="w-full accent-gold" />
              </label>
              <select value={active.blend} onChange={(e) => updateSurface({ blend: e.target.value as BlendMode })} className="w-full px-3 py-2 rounded-lg border border-white/10 bg-ink/60 text-xs text-cream">
                <option value="multiply">Natural Shadow (Multiply)</option>
                <option value="soft-light">Soft Light</option>
                <option value="color">True Hue (Color)</option>
              </select>
            </div>

            {activeSurface === "wall" && (
              <div className="space-y-2 pt-3 border-t border-white/10">
                <div className="text-xs font-semibold uppercase tracking-wider text-sand/60">Wallpaper Designs</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {WALLPAPERS.map((wp) => (
                    <button
                      key={wp.id}
                      onClick={() => {
                        const mask = masksRef.current.wall;
                        if (mask && !getMaskBounds(mask, dimsRef.current.w, dimsRef.current.h)) {
                          autoBand("wall", Math.round(dimsRef.current.h * 0.2), Math.round(dimsRef.current.h * 0.72));
                        }
                        updateSurface({ pattern: wp.id });
                      }}
                      className={`px-2.5 py-2 rounded-lg border text-[11px] font-semibold text-left transition-all ${active.pattern === wp.id ? "bg-gold text-ink border-gold" : "border-white/10 bg-ink/50 text-sand/75 hover:border-gold/40"}`}
                    >
                      {wp.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeSurface === "ceiling" && (
              <div className="space-y-2 pt-3 border-t border-white/10">
                <div className="text-xs font-semibold uppercase tracking-wider text-sand/60">Ceiling Designs</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {CEILING_DESIGNS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        const mask = masksRef.current.ceiling;
                        if (mask && !getMaskBounds(mask, dimsRef.current.w, dimsRef.current.h)) {
                          autoBand("ceiling", 0, Math.round(dimsRef.current.h * 0.24));
                        }
                        updateSurface({ pattern: c.id });
                      }}
                      className={`px-2.5 py-2 rounded-lg border text-[11px] font-semibold text-left transition-all ${active.pattern === c.id ? "bg-gold text-ink border-gold" : "border-white/10 bg-ink/50 text-sand/75 hover:border-gold/40"}`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeSurface === "floor" && (
              <div className="space-y-2 pt-3 border-t border-white/10">
                <div className="text-xs font-semibold uppercase tracking-wider text-sand/60">Floor Finishes</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {FLOOR_PATTERNS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        const mask = masksRef.current.floor;
                        if (mask && !getMaskBounds(mask, dimsRef.current.w, dimsRef.current.h)) {
                          autoBand("floor", Math.round(dimsRef.current.h * 0.72), dimsRef.current.h);
                        }
                        updateSurface({ pattern: f.id });
                      }}
                      className={`px-2.5 py-2 rounded-lg border text-[11px] font-semibold text-left transition-all ${active.pattern === f.id ? "bg-gold text-ink border-gold" : "border-white/10 bg-ink/50 text-sand/75 hover:border-gold/40"}`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* furniture */}
            <div className="space-y-2 pt-3 border-t border-white/10">
              <div className="text-xs font-semibold uppercase tracking-wider text-sand/60">Place Furniture</div>
              <div className="grid grid-cols-3 gap-1.5">
                {FURNITURE.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => addFurniture(f.id)}
                    className="px-2 py-2 rounded-lg border border-white/10 bg-ink/50 text-[11px] font-medium text-sand/75 hover:border-gold/50 hover:text-gold transition-all"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-sand/40">Click to add — drag to position, click piece to resize/remove.</p>
            </div>

            <button onClick={handleAttach} className="btn-gold w-full">
              Send Spec to Inquiry <ArrowRight size={16} />
            </button>
          </aside>
        </div>
      </Reveal>
    </div>
  );
}
