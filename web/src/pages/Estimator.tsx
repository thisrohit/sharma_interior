import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, Check, Home, Building2, KeyRound, Trees } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

const SCOPES = [
  { label: "1BHK Apartment", area: 550, icon: KeyRound },
  { label: "2BHK Apartment", area: 950, icon: Home },
  { label: "Full Home (3 BHK)", area: 1450, icon: Home },
  { label: "Villa / Independent House", area: 2500, icon: Trees },
  { label: "Office / Commercial", area: 1200, icon: Building2 },
  { label: "Single Room / Kitchen", area: 280, icon: KeyRound },
];

const TIERS = [
  { label: "Essential", rate: 1400, desc: "Clean modular finishes, standard hardware" },
  { label: "Premium", rate: 2100, desc: "Designer finishes, soft-close, quartz tops" },
  { label: "Luxury", rate: 3200, desc: "Imported finishes, marble, smart hardware" },
];

const ADDONS: { id: string; label: string; desc: string; rate?: number; flat?: number }[] = [
  { id: "lighting", label: "Smart Lighting", desc: "Cove + scene lighting design", rate: 100 },
  { id: "millwork", label: "Custom Millwork", desc: "Built-in study/TV/pooja units", rate: 125 },
  { id: "acoustic", label: "Acoustic Ceiling", desc: "Sound-dampening false ceiling", rate: 75 },
  { id: "wardrobe", label: "Wardrobe Systems", desc: "Sliding/loft wardrobes per bedroom", rate: 150 },
  { id: "hardware", label: "Premium Hardware Upgrade", desc: "Hettich/Blum soft-close upgrade", rate: 80 },
  { id: "vastu", label: "Vastu Audit", desc: "One-time consultation by our expert", flat: 45000 },
];

const inr = (n: number) =>
  n >= 1_00_00_000 ? `₹${(n / 1_00_00_000).toFixed(2)} Cr` : `₹${(n / 1_00_000).toFixed(2)}L`;

function timeline(area: number): string {
  if (area < 700) return "4–6 weeks";
  if (area < 1200) return "6–8 weeks";
  if (area < 1800) return "8–12 weeks";
  return "12–18 weeks";
}

export default function Estimator() {
  const [scopeIdx, setScopeIdx] = useState(2);
  const [tierIdx, setTierIdx] = useState(1);
  const [area, setArea] = useState(SCOPES[2].area);
  const [addons, setAddons] = useState<string[]>(["lighting", "acoustic"]);
  const navigate = useNavigate();

  const scope = SCOPES[scopeIdx];
  const tier = TIERS[tierIdx];

  const calc = useMemo(() => {
    const base = area * tier.rate;
    const civil = base * 0.6;
    const joinery = base * 0.28;
    const fee = base * 0.12;
    const addonTotal = ADDONS.filter((a) => addons.includes(a.id)).reduce(
      (s, a) => s + (a.flat ?? (a.rate ?? 0) * area),
      0
    );
    return { base, civil, joinery, fee, addonTotal, total: base + addonTotal };
  }, [area, tier, addons]);

  const attach = () => {
    const summary = {
      scope: scope.label,
      tier: `${tier.label} (₹${tier.rate.toLocaleString("en-IN")}/sq.ft.)`,
      area,
      addons: ADDONS.filter((a) => addons.includes(a.id)).map((a) => a.label),
      total: inr(calc.total),
      timeline: timeline(area),
    };
    sessionStorage.setItem("sharma_estimate", JSON.stringify(summary));
    navigate("/contact");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <SectionHeading
        eyebrow="Instant Estimate"
        title={<>Live Cost <span className="gold-text italic">Estimator</span></>}
        subtitle="Indicative INR pricing for interior work across Guwahati. Move the sliders — the estimate updates live."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_420px]">
        {/* Controls */}
        <div className="space-y-10">
          {/* Scope */}
          <Reveal>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-sand/60 mb-4">Scope / Room</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SCOPES.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => { setScopeIdx(i); setArea(s.area); }}
                  className={`rounded-xl border p-4 text-left transition-all duration-300 ${
                    scopeIdx === i ? "border-gold bg-gold/10" : "border-white/10 bg-coal/50 hover:border-gold/40"
                  }`}
                >
                  <s.icon size={18} className={scopeIdx === i ? "text-gold" : "text-sand/50"} />
                  <p className={`mt-2 text-sm font-medium ${scopeIdx === i ? "text-gold" : "text-cream/80"}`}>{s.label}</p>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Tier */}
          <Reveal delay={0.05}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-sand/60 mb-4">Finish Tier</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {TIERS.map((t, i) => (
                <button
                  key={t.label}
                  onClick={() => setTierIdx(i)}
                  className={`rounded-xl border p-5 text-left transition-all duration-300 ${
                    tierIdx === i ? "border-gold bg-gold/10" : "border-white/10 bg-coal/50 hover:border-gold/40"
                  }`}
                >
                  <p className={`font-display text-lg ${tierIdx === i ? "text-gold" : "text-cream"}`}>{t.label}</p>
                  <p className="mt-1 text-sm text-gold/90 font-semibold">₹{t.rate.toLocaleString("en-IN")} / sq.ft.</p>
                  <p className="mt-2 text-xs text-sand/60 leading-relaxed">{t.desc}</p>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Area */}
          <Reveal delay={0.1}>
            <div className="flex items-end justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-sand/60">Carpet Area</h3>
              <p className="font-display text-2xl gold-text">{area.toLocaleString("en-IN")} sq. ft.</p>
            </div>
            <input
              type="range"
              min={150}
              max={4000}
              step={50}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="mt-4 w-full accent-gold"
            />
            <div className="flex justify-between text-xs text-sand/40 mt-1">
              <span>150 sq.ft.</span><span>4,000 sq.ft.</span>
            </div>
          </Reveal>

          {/* Add-ons */}
          <Reveal delay={0.15}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-sand/60 mb-4">Architectural Add-ons</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {ADDONS.map((a) => {
                const on = addons.includes(a.id);
                const price = a.flat ?? (a.rate ?? 0) * area;
                return (
                  <button
                    key={a.id}
                    onClick={() => setAddons(on ? addons.filter((x) => x !== a.id) : [...addons, a.id])}
                    className={`rounded-xl border p-4 text-left transition-all duration-300 flex items-start gap-3 ${
                      on ? "border-gold bg-gold/10" : "border-white/10 bg-coal/50 hover:border-gold/40"
                    }`}
                  >
                    <span className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${on ? "bg-gold border-gold text-ink" : "border-white/20"}`}>
                      {on && <Check size={13} />}
                    </span>
                    <span>
                      <span className={`block text-sm font-medium ${on ? "text-gold" : "text-cream/85"}`}>{a.label}</span>
                      <span className="block text-xs text-sand/55 mt-0.5">{a.desc}</span>
                      <span className="block text-xs text-gold/80 mt-1 font-semibold">+{inr(price)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Live estimate card */}
        <Reveal delay={0.1} className="lg:sticky lg:top-28 self-start">
          <div className="rounded-3xl border border-gold/25 bg-coal/60 p-8">
            <div className="flex items-center gap-2 text-gold">
              <Calculator size={18} />
              <span className="text-xs font-semibold uppercase tracking-[0.3em]">Live Estimate</span>
            </div>
            <p className="mt-1 text-xs text-sand/50">Indicative INR · {scope.label} · {tier.label}</p>

            <div className="mt-6 space-y-3 text-sm">
              <Row label="Civil, Carpentry & Finishes (60%)" value={inr(calc.civil)} />
              <Row label="Modular Joinery & Fixtures (28%)" value={inr(calc.joinery)} />
              <Row label="Design, 3D & Supervision Fee (12%)" value={inr(calc.fee)} />
              {calc.addonTotal > 0 && (
                <Row label={`Selected Add-ons (${addons.length})`} value={inr(calc.addonTotal)} accent />
              )}
            </div>

            <div className="mt-6 border-t border-white/10 pt-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-sand/50">Indicative Total</p>
                  <p className="text-xs text-sand/50 mt-0.5">Est. timeline: {timeline(area)}</p>
                </div>
                <motion.p
                  key={calc.total}
                  initial={{ scale: 0.96, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="font-display text-4xl gold-text"
                >
                  {inr(calc.total)}
                </motion.p>
              </div>
            </div>

            <button onClick={attach} className="btn-gold w-full mt-7">
              Attach Estimate to Inquiry <ArrowRight size={16} />
            </button>
            <p className="mt-3 text-center text-[11px] text-sand/40">
              Takes you to the contact form with this estimate attached.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sand/70">{label}</span>
      <span className={accent ? "text-gold font-semibold" : "text-cream/90"}>{value}</span>
    </div>
  );
}
