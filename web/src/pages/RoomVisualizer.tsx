import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, RotateCcw, Shuffle, ArrowRight, Image as ImageIcon, X } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

type Surface = "ceiling" | "floor" | "backWall" | "sideWall";

const PALETTE = [
  "#f7f3ec", "#efe7d8", "#e8dcc8", "#dcc9a8", "#cbb488", "#b89b74",
  "#9a7d5c", "#7d6248", "#5c4a38", "#3f3a36", "#8a9a7b", "#6d8296",
  "#a5714f", "#7c5a48", "#4f6b5a", "#35586b",
];

const CEILING_STYLES = [
  { id: "flat", label: "Flat Paint" },
  { id: "pop", label: "POP Border" },
  { id: "cove", label: "Cove Lighting" },
  { id: "panels", label: "Gypsum Panels" },
  { id: "slats", label: "Wooden Slats" },
  { id: "designer", label: "Designer Grid" },
];

const FLOOR_MATERIALS = [
  { id: "vitrified", label: "Vitrified Tiles" },
  { id: "marble", label: "Marble" },
  { id: "wood", label: "Wooden Planks" },
  { id: "carpet", label: "Carpet" },
  { id: "stone", label: "Stone Tiles" },
];

const WALL_TEXTURES = [
  { id: "smooth", label: "Smooth" },
  { id: "texture", label: "Texture Paint" },
  { id: "limewash", label: "Lime Wash" },
];

interface Design {
  ceiling: string; floor: string; backWall: string; sideWall: string;
  ceilingStyle: string; floorMat: string; wallTexture: string;
}

const DEFAULT_DESIGN: Design = {
  ceiling: "#f7f3ec", floor: "#cbb488", backWall: "#efe7d8", sideWall: "#e8dcc8",
  ceilingStyle: "pop", floorMat: "vitrified", wallTexture: "smooth",
};

const SURFACES: { id: Surface; label: string }[] = [
  { id: "ceiling", label: "Ceiling" },
  { id: "floor", label: "Flooring" },
  { id: "backWall", label: "Back Wall" },
  { id: "sideWall", label: "Side Wall" },
];

export default function RoomVisualizer() {
  const [design, setDesign] = useState<Design>(DEFAULT_DESIGN);
  const [selected, setSelected] = useState<Surface>("backWall");
  const [photo, setPhoto] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const set = <K extends keyof Design>(k: K, v: Design[K]) => setDesign((d) => ({ ...d, [k]: v }));

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setPhoto(URL.createObjectURL(f));
  };

  const randomize = () => {
    const pick = () => PALETTE[Math.floor(Math.random() * PALETTE.length)];
    setDesign({
      ceiling: pick(), floor: pick(), backWall: pick(), sideWall: pick(),
      ceilingStyle: CEILING_STYLES[Math.floor(Math.random() * CEILING_STYLES.length)].id,
      floorMat: FLOOR_MATERIALS[Math.floor(Math.random() * FLOOR_MATERIALS.length)].id,
      wallTexture: WALL_TEXTURES[Math.floor(Math.random() * WALL_TEXTURES.length)].id,
    });
  };

  const attach = () => {
    sessionStorage.setItem("sharma_room_design", JSON.stringify({ ...design, hasPhoto: !!photo }));
    navigate("/contact");
  };

  const sel = (s: Surface) =>
    `cursor-pointer transition-all duration-200 ${selected === s ? "stroke-gold" : "stroke-transparent"}`;

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <SectionHeading
        eyebrow="Try Before You Build"
        title={<>Design your room. <span className="gold-text italic">See it first.</span></>}
        subtitle="Upload a photo of your room, then click any surface — ceiling, walls or floor — to repaint and restyle it live."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* Canvas */}
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-coal/60 overflow-hidden">
            {/* toolbar */}
            <div className="flex flex-wrap items-center gap-3 px-5 py-4 border-b border-white/8">
              <button onClick={() => fileRef.current?.click()} className="btn-ghost !py-2 !px-4 text-xs">
                <Upload size={14} /> {photo ? "Change Photo" : "Upload Room Photo"}
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onUpload} />
              {photo && (
                <button onClick={() => setPhoto(null)} className="text-xs text-sand/60 hover:text-red-400 flex items-center gap-1">
                  <X size={13} /> Remove photo
                </button>
              )}
              <div className="flex-1" />
              <button onClick={randomize} className="btn-ghost !py-2 !px-4 text-xs"><Shuffle size={14} /> Surprise Me</button>
              <button onClick={() => setDesign(DEFAULT_DESIGN)} className="btn-ghost !py-2 !px-4 text-xs"><RotateCcw size={14} /> Reset</button>
            </div>

            <div className="relative">
              {photo && (
                <img src={photo} alt="your room" className="absolute inset-0 h-full w-full object-cover opacity-40" />
              )}
              <svg viewBox="0 0 800 600" className="relative w-full h-auto block">
                <defs>
                  <clipPath id="clip-ceiling"><polygon points="60,60 740,60 560,140 240,140" /></clipPath>
                  <clipPath id="clip-back"><rect x="240" y="140" width="320" height="280" /></clipPath>
                  <clipPath id="clip-side"><polygon points="60,60 240,140 240,420 60,340" /></clipPath>
                  <clipPath id="clip-floor"><polygon points="60,340 240,420 560,420 740,340" /></clipPath>
                  <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="rgba(0,0,0,0.08)" />
                  </pattern>
                  <linearGradient id="lime" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
                    <stop offset="50%" stopColor="rgba(0,0,0,0.05)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
                  </linearGradient>
                </defs>

                {/* room shapes — rendered back to front */}
                <g>
                  {/* side wall */}
                  <polygon points="60,60 240,140 240,420 60,340" fill={design.sideWall} strokeWidth="3" className={sel("sideWall")} onClick={() => setSelected("sideWall")} />
                  {design.wallTexture !== "smooth" && (
                    <polygon points="60,60 240,140 240,420 60,340" fill={design.wallTexture === "limewash" ? "url(#lime)" : "url(#dots)"} pointerEvents="none" />
                  )}
                  {/* back wall */}
                  <rect x="240" y="140" width="320" height="280" fill={design.backWall} strokeWidth="3" className={sel("backWall")} onClick={() => setSelected("backWall")} />
                  {design.wallTexture !== "smooth" && (
                    <rect x="240" y="140" width="320" height="280" fill={design.wallTexture === "limewash" ? "url(#lime)" : "url(#dots)"} pointerEvents="none" />
                  )}
                  {/* door + window on back wall */}
                  <g pointerEvents="none">
                    <rect x="300" y="250" width="64" height="170" rx="2" fill="#3a322b" opacity="0.85" />
                    <rect x="420" y="230" width="90" height="80" rx="3" fill="#9db8c9" opacity="0.7" stroke="#3a322b" strokeWidth="4" />
                    <line x1="465" y1="230" x2="465" y2="310" stroke="#3a322b" strokeWidth="3" />
                  </g>
                  {/* floor */}
                  <polygon points="60,340 240,420 560,420 740,340" fill={design.floor} strokeWidth="3" className={sel("floor")} onClick={() => setSelected("floor")} />
                  <FloorDetail mat={design.floorMat} />
                  {/* ceiling */}
                  <polygon points="60,60 740,60 560,140 240,140" fill={design.ceiling} strokeWidth="3" className={sel("ceiling")} onClick={() => setSelected("ceiling")} />
                  <CeilingDetail style={design.ceilingStyle} />
                </g>
              </svg>
              {!photo && (
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-sand/50">
                  <ImageIcon size={13} /> Click any surface to select it — or upload your room photo first
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Controls */}
        <Reveal delay={0.1} className="space-y-6 self-start">
          {/* surface picker */}
          <div className="rounded-2xl border border-white/10 bg-coal/50 p-5">
            <p className="label">Select Surface</p>
            <div className="grid grid-cols-2 gap-2">
              {SURFACES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelected(s.id)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    selected === s.id ? "bg-gold text-ink" : "bg-ink/50 border border-white/10 text-sand/75 hover:border-gold/40"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* colour */}
          <div className="rounded-2xl border border-white/10 bg-coal/50 p-5">
            <p className="label">Colour</p>
            <div className="grid grid-cols-8 gap-2">
              {PALETTE.map((c) => (
                <button
                  key={c}
                  onClick={() => set(selected === "ceiling" ? "ceiling" : selected === "floor" ? "floor" : selected === "backWall" ? "backWall" : "sideWall", c)}
                  className={`aspect-square rounded-lg border-2 transition-transform hover:scale-110 ${
                    design[selected as "ceiling" | "floor" | "backWall" | "sideWall"] === c ? "border-gold" : "border-white/15"
                  }`}
                  style={{ background: c }}
                  title={c}
                />
              ))}
            </div>
          </div>

          {/* contextual options */}
          {selected === "ceiling" && (
            <div className="rounded-2xl border border-white/10 bg-coal/50 p-5">
              <p className="label">Ceiling Design</p>
              <div className="flex flex-wrap gap-2">
                {CEILING_STYLES.map((s) => (
                  <button key={s.id} onClick={() => set("ceilingStyle", s.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${design.ceilingStyle === s.id ? "bg-gold text-ink" : "bg-ink/50 border border-white/10 text-sand/75 hover:border-gold/40"}`}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selected === "floor" && (
            <div className="rounded-2xl border border-white/10 bg-coal/50 p-5">
              <p className="label">Flooring Material</p>
              <div className="flex flex-wrap gap-2">
                {FLOOR_MATERIALS.map((m) => (
                  <button key={m.id} onClick={() => set("floorMat", m.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${design.floorMat === m.id ? "bg-gold text-ink" : "bg-ink/50 border border-white/10 text-sand/75 hover:border-gold/40"}`}>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(selected === "backWall" || selected === "sideWall") && (
            <div className="rounded-2xl border border-white/10 bg-coal/50 p-5">
              <p className="label">Wall Finish</p>
              <div className="flex flex-wrap gap-2">
                {WALL_TEXTURES.map((t) => (
                  <button key={t.id} onClick={() => set("wallTexture", t.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${design.wallTexture === t.id ? "bg-gold text-ink" : "bg-ink/50 border border-white/10 text-sand/75 hover:border-gold/40"}`}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button onClick={attach} className="btn-gold w-full">
            Attach Design to Inquiry <ArrowRight size={16} />
          </button>
        </Reveal>
      </div>
    </div>
  );
}

/* ---------- ceiling design overlays ---------- */
function CeilingDetail({ style }: { style: string }) {
  const pts = { x1: 60, y1: 60, x2: 740, y2: 60, x3: 560, y3: 140, x4: 240, y4: 140 };
  switch (style) {
    case "pop":
      return (
        <g clipPath="url(#clip-ceiling)" pointerEvents="none">
          <polygon points="110,80 690,80 545,128 255,128" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="10" />
          <polygon points="110,80 690,80 545,128 255,128" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="2" />
        </g>
      );
    case "cove":
      return (
        <g clipPath="url(#clip-ceiling)" pointerEvents="none">
          <polygon points={ptsString(pts, 22)} fill="none" stroke="rgba(255,240,200,0.95)" strokeWidth="14" opacity="0.9" />
          <polygon points={ptsString(pts, 22)} fill="none" stroke="rgba(255,220,150,0.5)" strokeWidth="26" opacity="0.5" />
        </g>
      );
    case "panels":
      return (
        <g clipPath="url(#clip-ceiling)" pointerEvents="none" stroke="rgba(0,0,0,0.15)" strokeWidth="2">
          <line x1="330" y1="62" x2="430" y2="138" />
          <line x1="470" y1="62" x2="530" y2="138" />
          <line x1="160" y1="74" x2="290" y2="132" />
          <line x1="640" y1="74" x2="510" y2="132" />
        </g>
      );
    case "slats":
      return (
        <g clipPath="url(#clip-ceiling)" pointerEvents="none" stroke="rgba(0,0,0,0.18)" strokeWidth="3">
          {[70, 82, 94, 106, 118].map((y) => (
            <line key={y} x1={60 + (y - 60) * 0.6} y1={y} x2={740 - (y - 60) * 0.6} y2={y} />
          ))}
        </g>
      );
    case "designer":
      return (
        <g clipPath="url(#clip-ceiling)" pointerEvents="none">
          <polygon points="120,84 680,84 540,126 260,126" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="8" />
          <line x1="400" y1="60" x2="400" y2="140" stroke="rgba(0,0,0,0.12)" strokeWidth="2" />
          <line x1="60" y1="100" x2="740" y2="100" stroke="rgba(0,0,0,0.1)" strokeWidth="2" />
        </g>
      );
    default:
      return null;
  }
}

function ptsString(p: { x1: number; y1: number; x2: number; y2: number; x3: number; y3: number; x4: number; y4: number }, inset: number) {
  const cx = 400, cy = 100;
  const pt = (x: number, y: number) => {
    const dx = x - cx, dy = y - cy;
    const d = Math.hypot(dx, dy) || 1;
    return `${x - (dx / d) * inset},${y - (dy / d) * inset}`;
  };
  return [pt(p.x1, p.y1), pt(p.x2, p.y2), pt(p.x3, p.y3), pt(p.x4, p.y4)].join(" ");
}

/* ---------- floor material overlays ---------- */
function FloorDetail({ mat }: { mat: string }) {
  switch (mat) {
    case "marble":
      return (
        <g clipPath="url(#clip-floor)" pointerEvents="none" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5">
          <path d="M120,350 Q300,380 480,400 T740,330" />
          <path d="M60,360 Q240,390 420,405 T700,345" />
          <path d="M200,345 Q360,375 520,395" />
        </g>
      );
    case "wood":
      return (
        <g clipPath="url(#clip-floor)" pointerEvents="none" stroke="rgba(0,0,0,0.15)" strokeWidth="2">
          {[355, 370, 385, 400].map((y) => (
            <line key={y} x1={60 + (y - 340) * 1.2} y1={y} x2={740 - (y - 340) * 1.2} y2={y} />
          ))}
        </g>
      );
    case "carpet":
      return <rect x="0" y="0" width="800" height="600" fill="url(#dots)" clipPath="url(#clip-floor)" pointerEvents="none" />;
    case "stone":
      return (
        <g clipPath="url(#clip-floor)" pointerEvents="none" stroke="rgba(0,0,0,0.18)" strokeWidth="2">
          <line x1="200" y1="345" x2="330" y2="415" />
          <line x1="400" y1="360" x2="470" y2="415" />
          <line x1="580" y1="355" x2="610" y2="410" />
          <line x1="60" y1="375" x2="240" y2="420" />
          <line x1="330" y1="350" x2="480" y2="415" />
        </g>
      );
    default: // vitrified grid
      return (
        <g clipPath="url(#clip-floor)" pointerEvents="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5">
          {[360, 380, 400].map((y) => (
            <line key={y} x1={60 + (y - 340) * 1.2} y1={y} x2={740 - (y - 340) * 1.2} y2={y} />
          ))}
          <line x1="300" y1="345" x2="370" y2="420" />
          <line x1="500" y1="355" x2="540" y2="420" />
        </g>
      );
  }
}
