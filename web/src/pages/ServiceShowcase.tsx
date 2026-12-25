import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { SHOWCASES } from "../data/showcases";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { SEO } from "../components/SEO";

const TIER_ORDER = ["Essential", "Mid-Range", "Premium"];

const SHOWCASE_SEO: Record<string, { title: string; description: string }> = {
  "interior-design": {
    title: "Interior Design Guwahati — Residential & Commercial Interiors | Sharma Interior",
    description: "Full-service interior design in Guwahati & North East India — living rooms, bedrooms, kitchens, offices and retail spaces designed and executed by Sharma Interior.",
  },
  "commercial-fitout": {
    title: "Commercial Fit-Out Guwahati — Office, Retail & Showroom Interiors | Sharma Interior",
    description: "Commercial interior fit-out in Guwahati: corporate offices, retail showrooms, cafés & clinics. Design, execution and project management by Sharma Interior.",
  },
  "false-ceiling-lighting": {
    title: "False Ceiling & Lighting Design Guwahati — POP, Cove, Gypsum | Sharma Interior",
    description: "False ceiling, POP ceiling, cove lighting & ambient lighting design in Guwahati. Explore premium ceiling concepts by Sharma Interior.",
  },
  "home-renovation": {
    title: "Home Renovation Guwahati — Renovate, Remodel & Transform | Sharma Interior",
    description: "Home renovation experts in Guwahati — transform old homes with modern false ceilings, modular kitchens, wardrobes and complete remodeling by Sharma Interior.",
  },
  "wardrobe-storage": {
    title: "Wardrobe & Modular Storage Design Guwahati — TV Units, Closets | Sharma Interior",
    description: "Custom wardrobe, TV unit and modular storage design in Guwahati — built-in closets, bedroom storage and space-saving furniture by Sharma Interior.",
  },
};

export default function ServiceShowcase() {
  const { key } = useParams();
  const config = key ? SHOWCASES[key] : undefined;
  const [tier, setTier] = useState<string>("all");

  const tiers = useMemo(() => {
    if (!config) return [];
    const present = new Set(config.items.map((i) => i.tier).filter(Boolean));
    return TIER_ORDER.filter((t) => present.has(t));
  }, [config]);

  if (!config) {
    return (
      <div className="min-h-screen pt-48 text-center">
        <p className="font-display text-3xl text-cream">Page not found.</p>
        <Link to="/services" className="btn-ghost mt-6">Back to Services</Link>
      </div>
    );
  }

  const items = config.items.filter((i) => tier === "all" || i.tier === tier);

  const seo = SHOWCASE_SEO[key ?? ""];
  return (
    <div className="pt-32 pb-28">
      {seo && <SEO title={seo.title} description={seo.description} path={`/showcase/${key}`} />}
      {/* Hero */}
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">{config.eyebrow}</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95] text-cream text-balance">
            {config.title} <span className="gold-text italic">concepts.</span>
          </h1>
          <p className="mt-6 text-sand/80 text-lg leading-relaxed">{config.subtitle}</p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="btn-gold">Book Free Consultation <ArrowRight size={16} /></Link>
            <Link to="/services" className="btn-ghost"><ArrowLeft size={15} /> All Services</Link>
          </div>
        </Reveal>
      </div>

      {/* Tier filter */}
      {tiers.length > 0 && (
        <div className="mx-auto max-w-7xl px-6 mt-14">
          <Reveal className="flex flex-wrap justify-center gap-3">
            {["all", ...tiers].map((t) => (
              <button
                key={t}
                onClick={() => setTier(t)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  tier === t
                    ? "bg-gold text-ink"
                    : "border border-white/10 text-sand/70 hover:border-gold/50 hover:text-gold"
                }`}
              >
                {t === "all" ? "All" : t}
              </button>
            ))}
          </Reveal>
        </div>
      )}

      {/* Cards */}
      <div className="mx-auto max-w-7xl px-6 mt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={tier}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid gap-8 md:grid-cols-2"
          >
            {items.map((item) => (
              <article
                key={item.id}
                className="group rounded-3xl border border-white/8 bg-coal/50 overflow-hidden hover:border-gold/40 transition-colors duration-500"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-smoke">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {item.tier && (
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full bg-ink/60 backdrop-blur-md border border-white/10 text-gold">
                        {item.tier}
                      </span>
                    )}
                    {item.recommendedFor && (
                      <span className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-ink/60 backdrop-blur-md border border-white/10 text-sand/80">
                        {item.recommendedFor}
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl text-cream">{item.title}</h3>

                  {/* meta chips */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {config.metaKeys.map(({ key: mk, label }) => {
                      const val = item[mk];
                      if (!val) return null;
                      return (
                        <span key={mk} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-sand/70">
                          {label}: {String(val)}
                        </span>
                      );
                    })}
                  </div>

                  <p className="mt-4 text-sm text-sand/75 leading-relaxed">{item.description ?? item.shortDescription}</p>

                  {item.features && item.features.length > 0 && (
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {item.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-sand/70">
                          <Check size={13} className="mt-0.5 shrink-0 text-gold" /> {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 mt-24 text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl text-cream text-balance">
            Like what you see? <span className="gold-text italic">Let's spec yours.</span>
          </h2>
          <p className="mt-4 text-sand/70">
            Every concept above is customizable — materials, layout and finishes tuned to your space and budget.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="btn-gold">Book Consultation <ArrowRight size={16} /></Link>
            <Link to="/estimator" className="btn-ghost">Estimate Cost</Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
