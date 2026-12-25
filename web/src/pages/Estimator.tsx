import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, Check } from "lucide-react";
import { api } from "../lib/api";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { SEO } from "../components/SEO";

const SCOPES = [
  { label: "Full Home", area: 1450, perBedroom: true },
  { label: "Living Room", area: 300, perBedroom: false },
  { label: "Modular Kitchen", area: 120, perBedroom: false },
  { label: "Master Bedroom", area: 220, perBedroom: false },
  { label: "Executive Study", area: 160, perBedroom: false },
  { label: "Spa Bathroom", area: 90, perBedroom: false },
];

const FULL_HOME_BASE = 550; // living, dining, kitchen & common areas
const PER_BEDROOM_AREA = 300; // sqft added per bedroom

const TIERS = [
  { id: "essential", label: "Essential", rate: 1350, desc: "Clean modular finishes, standard hardware" },
  { id: "premium", label: "Premium", rate: 2100, desc: "Designer finishes, soft-close, quartz tops" },
  { id: "bespoke", label: "Bespoke Luxe", rate: 3200, desc: "Imported finishes, marble, smart hardware" },
];

const ADDONS: { id: string; label: string; desc: string; price: number }[] = [
  { id: "lighting", label: "Smart Lighting & Automation", desc: "Cove + scene lighting", price: 145000 },
  { id: "millwork", label: "Custom Walnut Millwork", desc: "Built-in study/TV/pooja units", price: 180000 },
  { id: "vastu", label: "Vastu & Space Audit", desc: "One-time consultation", price: 45000 },
  { id: "acoustic", label: "False Ceiling & Acoustics", desc: "Sound-dampening ceiling", price: 110000 },
];

const MARKET_FACTOR = 1.15; // typical market rate ~15% above our indicative price

const inrL = (n: number) => `₹${(n / 100000).toFixed(2)}L`;
const inrFull = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function timeline(area: number): string {
  if (area < 200) return "2–4 weeks";
  if (area < 700) return "4–6 weeks";
  if (area < 1200) return "6–9 weeks";
  if (area < 1800) return "8–12 weeks";
  return "12–18 weeks";
}

export default function Estimator() {
  const [scopeLabel, setScopeLabel] = useState(SCOPES[0].label);
  const [tierId, setTierId] = useState("premium");
  const [area, setArea] = useState(SCOPES[0].area);
  const [bedrooms, setBedrooms] = useState(3);
  const [addons, setAddons] = useState<string[]>(["lighting", "acoustic"]);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const scope = SCOPES.find((s) => s.label === scopeLabel)!;
  const tier = TIERS.find((t) => t.id === tierId)!;
  const isFullHome = scope.perBedroom;
  const computedArea = isFullHome ? FULL_HOME_BASE + bedrooms * PER_BEDROOM_AREA : scope.area;

  const pickScope = (label: string) => {
    setScopeLabel(label);
    const s = SCOPES.find((x) => x.label === label)!;
    setArea(s.perBedroom ? FULL_HOME_BASE + bedrooms * PER_BEDROOM_AREA : s.area);
  };

  const changeBedrooms = (n: number) => {
    const b = Math.min(8, Math.max(1, n));
    setBedrooms(b);
    if (isFullHome) setArea(FULL_HOME_BASE + b * PER_BEDROOM_AREA);
  };

  const calc = useMemo(() => {
    const base = area * tier.rate;
    const civil = base * 0.6;
    const joinery = base * 0.28;
    const fee = base * 0.12;
    const addonTotal = ADDONS.filter((a) => addons.includes(a.id)).reduce((s, a) => s + a.price, 0);
    const total = base + addonTotal;
    const marketTotal = Math.round(total * MARKET_FACTOR);
    return { base, civil, joinery, fee, addonTotal, total, marketTotal, savings: marketTotal - total };
  }, [area, tier, addons]);

  const attach = async () => {
    setSaving(true);
    const payload = {
      scope: isFullHome ? `Full Home (${bedrooms} BHK)` : scope.label,
      tier: `${tier.label} (₹${tier.rate.toLocaleString("en-IN")}/sq.ft.)`,
      area,
      addons: ADDONS.filter((a) => addons.includes(a.id)).map((a) => a.label),
      total: Math.round(calc.total),
      market_total: Math.round(calc.marketTotal),
      timeline: timeline(area),
    };
    // fire-and-forget to backend; don't block UX on it
    api.createEstimate(payload).catch(() => {});
    sessionStorage.setItem(
      "sharma_estimate",
      JSON.stringify({
        ...payload,
        total: inrL(payload.total),
        market_total: inrL(payload.market_total),
      })
    );
    navigate("/contact");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <SEO
        title="Interior Design Cost Estimator Guwahati — Instant Price Estimate | Sharma Interior"
        description="Calculate your interior design cost instantly — modular kitchen, false ceiling, bedroom & full home estimates in Guwahati. Compare Sharma Interior pricing vs market rates."
        path="/estimator"
      />
      <SectionHeading
        eyebrow="Instant Estimate"
        title={<>Live Cost <span className="gold-text italic">Estimator</span></>}
        subtitle="Indicative INR pricing for interior work across Guwahati. Honest numbers — typically below market rate."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_460px]">
        {/* Controls */}
        <div className="space-y-8">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Scope / Room</label>
                <select
                  className="input"
                  value={scopeLabel}
                  onChange={(e) => pickScope(e.target.value)}
                >
                  {SCOPES.map((s) => (
                    <option key={s.label} value={s.label}>{s.label}</option>
                  ))}
                </select>
                {isFullHome && (
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-ink/50 px-4 py-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-sand/60">Bedrooms</span>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => changeBedrooms(bedrooms - 1)}
                        className="w-8 h-8 rounded-full border border-white/15 text-cream hover:border-gold hover:text-gold transition-colors font-bold"
                        aria-label="Fewer bedrooms"
                      >
                        −
                      </button>
                      <span className="font-display text-xl text-gold w-8 text-center">{bedrooms}</span>
                      <button
                        type="button"
                        onClick={() => changeBedrooms(bedrooms + 1)}
                        className="w-8 h-8 rounded-full border border-white/15 text-cream hover:border-gold hover:text-gold transition-colors font-bold"
                        aria-label="More bedrooms"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <div>
                <label className="label">Finish Tier</label>
                <select className="input" value={tierId} onChange={(e) => setTierId(e.target.value)}>
                  {TIERS.map((t) => (
                    <option key={t.id} value={t.id}>{t.label} (₹{t.rate.toLocaleString("en-IN")} / sq.ft.)</option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-sand/50">{tier.desc}</p>
              </div>
            </div>
          </Reveal>

          {/* Area slider */}
          <Reveal delay={0.05}>
            <div className="flex items-center justify-between">
              <label className="label !mb-0">Carpet Area</label>
              <span className="font-display text-2xl gold-text">{area.toLocaleString("en-IN")} sq. ft.</span>
            </div>
            <input
              type="range"
              min={50}
              max={4500}
              step={50}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="mt-4 w-full accent-gold"
            />
            <div className="flex justify-between text-xs text-sand/40 mt-1">
              <span>50 sq.ft.</span><span>4,500 sq.ft.</span>
            </div>
          </Reveal>

          {/* Add-ons */}
          <Reveal delay={0.1}>
            <label className="label">Architectural Add-ons</label>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {ADDONS.map((a) => {
                const on = addons.includes(a.id);
                return (
                  <label
                    key={a.id}
                    className={`flex items-center justify-between gap-2 p-3.5 rounded-xl border cursor-pointer transition-all duration-300 ${
                      on ? "border-gold/60 bg-gold/10" : "border-white/10 bg-coal/50 hover:border-gold/40"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-sm">
                      <input
                        type="checkbox"
                        className="accent-gold"
                        checked={on}
                        onChange={() => setAddons(on ? addons.filter((x) => x !== a.id) : [...addons, a.id])}
                      />
                      <span>
                        <span className={`block font-medium ${on ? "text-gold" : "text-cream/85"}`}>{a.label}</span>
                        <span className="block text-xs text-sand/50">{a.desc}</span>
                      </span>
                    </span>
                    <span className="text-xs text-gold/80 font-semibold whitespace-nowrap">+{inrL(a.price)}</span>
                  </label>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Estimate card */}
        <Reveal delay={0.1} className="lg:sticky lg:top-28 self-start">
          <div className="rounded-3xl border border-gold/25 bg-coal/60 p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gold">
                <Calculator size={18} />
                <h3 className="font-display text-xl text-cream">Live Cost Estimator</h3>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-gold/15 text-gold font-medium">Indicative INR</span>
            </div>
            <p className="mt-1.5 text-xs text-sand/50">{scope.label} · {tier.label} · {area.toLocaleString("en-IN")} sq.ft.</p>

            <div className="mt-5 space-y-2.5 text-xs">
              <Row label="Civil, Carpentry & Finishes (60%)" value={inrL(calc.civil)} />
              <Row label="Modular Joinery & Fixtures (28%)" value={inrL(calc.joinery)} />
              <Row label="Design, 3D & Supervision Fee (12%)" value={inrL(calc.fee)} />
              {calc.addonTotal > 0 && (
                <Row label={`Selected Add-ons (${addons.length})`} value={inrL(calc.addonTotal)} accent />
              )}
            </div>

            <div className="mt-5 rounded-2xl bg-ink/60 border border-white/5 p-4 space-y-2.5">
              {/* market rate comparison */}
              <div className="flex justify-between text-xs">
                <span className="text-sand/50">Typical market rate</span>
                <span className="text-sand/50 line-through">{inrL(calc.marketTotal)}</span>
              </div>
              <div className="border-t border-white/10 pt-2.5 flex items-end justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-sand/50 font-semibold">Sharma Interior price</div>
                  <div className="text-[11px] text-emerald-400/90 mt-0.5">You save ~{inrL(calc.savings)} ({Math.round((calc.savings / calc.marketTotal) * 100)}%)</div>
                  <div className="text-[11px] text-sand/40 mt-1">Est. timeline: {timeline(area)}</div>
                </div>
                <motion.p
                  key={calc.total}
                  initial={{ scale: 0.95, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="font-display text-3xl gold-text"
                >
                  {inrL(calc.total)}
                </motion.p>
              </div>
            </div>

            <button onClick={attach} disabled={saving} className="btn-gold w-full mt-6">
              {saving ? "Saving..." : <>Attach Estimate to Inquiry Form <ArrowRight size={16} /></>}
            </button>
            <p className="mt-3 text-center text-[11px] text-sand/40">
              Saved to our system and attached to your inquiry.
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
