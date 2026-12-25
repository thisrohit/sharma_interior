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
} from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

type SurfaceKey = "wall" | "ceiling" | "floor";
type ToolMode = "wand" | "brush" | "erase";
type BlendMode = "multiply" | "soft-light" | "color";
type CeilingPattern = "none" | "cove" | "coffered" | "slats" | "tray";
type FloorPattern = "none" | "oak" | "herringbone" | "travertine" | "terrazzo";

interface SurfaceState {
  color: string;
  opacity: number;
  blend: BlendMode;
  pattern: CeilingPattern | FloorPattern;
}

interface HistoryEntry {
  surface: SurfaceKey;
  mask: Uint8Array;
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

function drawCeilingPattern(
  ctx: CanvasRenderingContext2D,
  pattern: CeilingPattern,
  b: { minX: number; minY: number; maxX: number; maxY: number }
) {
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

function drawFloorPattern(
  ctx: CanvasRenderingContext2D,
  pattern: FloorPattern,
  b: { minX: number; minY: number; maxX: number; maxY: number }
) {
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

export default function RoomVisualizer() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const baseCanvasRef = useRef<HTMLCanvasElement>(document.createElement("canvas"));
  const layerCanvasRef = useRef<HTMLCanvasElement>(document.createElement("canvas"));
  const outCanvasRef = useRef<HTMLCanvasElement>(document.createElement("canvas"));
  const basePixelsRef = useRef<Uint8ClampedArray | null>(null);
  const dimsRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const masksRef = useRef<Record<SurfaceKey, Uint8Array | null>>({ wall: null, ceiling: null, floor: null });
  const historyRef = useRef<HistoryEntry[]>([]);
  const drawingRef = useRef(false);

  const [hasImage, setHasImage] = useState(false);
  const [activeSurface, setActiveSurface] = useState<SurfaceKey>("wall");
  const [tool, setTool] = useState<ToolMode>("wand");
  const [tolerance, setTolerance] = useState(34);
  const [brushSize, setBrushSize] = useState(36);
  const [compare, setCompare] = useState(false);
  const [splitPct, setSplitPct] = useState(50);
  const [statusMsg, setStatusMsg] = useState("Pick a sample room or upload your own photo to start.");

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

      for (let i = 0; i < w * h; i++) {
        if (mask[i]) {
          const p = i * 4;
          d[p] = r; d[p + 1] = g; d[p + 2] = b; d[p + 3] = alpha;
        }
      }
      layerCtx.putImageData(imgData, 0, 0);

      outCtx.save();
      outCtx.globalCompositeOperation = surf.blend;
      outCtx.drawImage(layerCanvasRef.current, 0, 0);
      outCtx.restore();

      if ((key === "ceiling" || key === "floor") && surf.pattern !== "none") {
        const patCanvas = document.createElement("canvas");
        patCanvas.width = w;
        patCanvas.height = h;
        const pCtx = patCanvas.getContext("2d");
        if (pCtx) {
          if (key === "ceiling") drawCeilingPattern(pCtx, surf.pattern as CeilingPattern, bounds);
          else drawFloorPattern(pCtx, surf.pattern as FloorPattern, bounds);
          const pImg = pCtx.getImageData(0, 0, w, h);
          for (let i = 0; i < w * h; i++) {
            if (!mask[i]) pImg.data[i * 4 + 3] = 0;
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

  const paintBrush = (cx: number, cy: number, erase: boolean) => {
    const mask = masksRef.current[activeSurface];
    const { w, h } = dimsRef.current;
    if (!mask || !w || !h) return;
    const r = Math.round(brushSize / 2);
    const rSq = r * r;
    for (let y = Math.max(0, Math.round(cy) - r); y <= Math.min(h - 1, Math.round(cy) + r); y++) {
      const dy = y - cy;
      for (let x = Math.max(0, Math.round(cx) - r); x <= Math.min(w - 1, Math.round(cx) + r); x++) {
        const dx = x - cx;
        if (dx * dx + dy * dy <= rSq) mask[y * w + x] = erase ? 0 : 255;
      }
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
    const summary = `Room Visualizer Spec — Walls: ${surfaces.wall.color} (${Math.round(surfaces.wall.opacity * 100)}%), Ceiling: ${surfaces.ceiling.color} + ${surfaces.ceiling.pattern}, Floor: ${surfaces.floor.color} + ${surfaces.floor.pattern}.`;
    sessionStorage.setItem(
      "sharma_room_design",
      JSON.stringify({
        ceiling: surfaces.ceiling.color,
        floor: surfaces.floor.color,
        backWall: surfaces.wall.color,
        sideWall: surfaces.wall.color,
        wallTexture: "custom paint",
        ceilingStyle: surfaces.ceiling.pattern,
        floorMat: surfaces.floor.pattern,
        hasPhoto: hasImage,
        summary,
      })
    );
    navigate("/contact");
  };

  const active = surfaces[activeSurface];

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <SectionHeading
        eyebrow="Interactive Room Studio"
        title={<>Paint your room. <span className="gold-text italic">See it first.</span></>}
        subtitle="Upload a photo of your room, click any wall, ceiling or floor to select it, then repaint and restyle — live."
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

        {/* sample rooms */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          {SAMPLE_IMAGES.map((s) => (
            <button key={s.id} onClick={() => loadImageSrc(s.src, s.label)} className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-coal/50 text-xs font-medium whitespace-nowrap text-cream/80 hover:border-gold/50 transition-colors">
              <img src={s.src} alt={s.label} className="w-8 h-6 rounded object-cover" />
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* canvas */}
          <div className="lg:col-span-8 space-y-3">
            <div className="relative bg-ink/40 rounded-3xl border border-white/10 overflow-hidden select-none">
              <canvas
                ref={canvasRef}
                className="w-full h-auto block cursor-crosshair max-h-[600px] object-contain mx-auto"
                onMouseDown={(e) => {
                  const pt = getCoords(e.clientX, e.clientY);
                  if (tool === "wand") floodSelect(pt.x, pt.y);
                  else {
                    pushHistory(activeSurface);
                    drawingRef.current = true;
                    paintBrush(pt.x, pt.y, tool === "erase");
                  }
                }}
                onMouseMove={(e) => {
                  if (!drawingRef.current || tool === "wand") return;
                  const pt = getCoords(e.clientX, e.clientY);
                  paintBrush(pt.x, pt.y, tool === "erase");
                }}
                onMouseUp={() => { drawingRef.current = false; }}
                onMouseLeave={() => { drawingRef.current = false; }}
              />
              {compare && (
                <div className="absolute top-0 bottom-0 w-0.5 bg-gold shadow pointer-events-none" style={{ left: `${splitPct}%` }} />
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
            </div>
          </div>

          {/* controls */}
          <aside className="lg:col-span-4 bg-coal/50 rounded-3xl border border-white/10 p-5 space-y-5 self-start">
            <div className="grid grid-cols-3 gap-1.5 bg-ink/60 p-1 rounded-xl">
              {(["wall", "ceiling", "floor"] as SurfaceKey[]).map((k) => (
                <button key={k} onClick={() => setActiveSurface(k)} className={`py-2 rounded-lg text-xs font-semibold capitalize transition-colors ${activeSurface === k ? "bg-gold text-ink" : "text-sand/60 hover:text-cream"}`}>
                  {k}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {([
                { id: "wand", label: "Smart Click", Icon: Wand2 },
                { id: "brush", label: "Brush", Icon: Brush },
                { id: "erase", label: "Erase", Icon: Eraser },
              ] as const).map(({ id, label, Icon }) => (
                <button key={id} onClick={() => setTool(id)} className={`py-2 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${tool === id ? "bg-gold text-ink border-gold" : "border-white/10 text-sand/70 hover:border-gold/40"}`}>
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
              <label className="block text-xs space-y-1 text-sand/70">
                <span className="flex justify-between"><span>Brush Size</span><strong className="text-cream">{brushSize}px</strong></span>
                <input type="range" min={12} max={85} value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))} className="w-full accent-gold" />
              </label>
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

            <button onClick={handleAttach} className="btn-gold w-full">
              Send Spec to Inquiry <ArrowRight size={16} />
            </button>
          </aside>
        </div>
      </Reveal>
    </div>
  );
}
