import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Home, Ruler, Warehouse, Sparkles } from "lucide-react";
import { modularKitchenCategories, type ModularKitchenGroup } from "../data/modularKitchens";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { SEO } from "../components/SEO";

const GROUPS: { key: ModularKitchenGroup; icon: typeof Home; blurb: string }[] = [
  {
    key: "Layouts",
    icon: Ruler,
    blurb: "The skeleton of your kitchen — pick the shape that fits your floor plan and lifestyle.",
  },
  {
    key: "Finishes & Shutters",
    icon: Sparkles,
    blurb: "The skin of your kitchen — choose a finish that matches your home's character and upkeep style.",
  },
  {
    key: "Smart Storage & Hardware",
    icon: Warehouse,
    blurb: "The brains of your kitchen — storage systems that make everyday cooking effortless.",
  },
];

const LAYOUT_GUIDE = [
  { title: "L-Shaped", best: "1BHK–3BHK flats, corner kitchens", why: "Uses two walls, keeps the center open, and gives you a proper work triangle without blocking walkways." },
  { title: "U-Shaped", best: "Large families, heavy cooks", why: "Three walls of storage and counter space — maximum everything, if you have the room." },
  { title: "Parallel (Galley)", best: "Narrow apartments", why: "Two facing counters keep wet and dry zones separate — fastest cooking layout for tight spaces." },
  { title: "Island", best: "Villas, penthouses, open plans", why: "A centerpiece for cooking + entertaining; needs generous floor area to breathe." },
  { title: "Straight", best: "Studios, rental kitchens", why: "Everything on one wall — cheapest, cleanest, and leaves the floor completely open." },
  { title: "G-Shaped", best: "Family homes with dining nook", why: "U-shape plus a peninsula — extra prep and breakfast counter without a full island's footprint." },
];

export default function ModularKitchen() {
  const [group, setGroup] = useState<ModularKitchenGroup>("Layouts");
  const items = modularKitchenCategories.filter((k) => k.group === group);

  return (
    <div className="pt-32 pb-28">
      <SEO
        title="Modular Kitchen Design Guwahati — L, U & Island Layouts, Acrylic & Laminate | Sharma Interior"
        description="Explore 12 modular kitchen concepts: L-shaped, U-shaped, island & parallel layouts with acrylic, PU & veneer finishes. Designed & executed by Sharma Interior, Guwahati."
        path="/modular-kitchen"
      />
      {/* Hero */}
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Modular Kitchens</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95] text-cream text-balance">
            Kitchens worth <span className="gold-text italic">cooking in.</span>
          </h1>
          <p className="mt-6 text-sand/80 text-lg leading-relaxed">
            From layout to finish to hardware — explore 12 modular kitchen concepts our team
            designs and installs across Guwahati. Every image is a real spec we build to order.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="btn-gold">Book Free Consultation <ArrowRight size={16} /></Link>
            <Link to="/services" className="btn-ghost"><ArrowLeft size={15} /> All Services</Link>
          </div>
        </Reveal>
      </div>

      {/* Which layout guide */}
      <section className="mx-auto max-w-7xl px-6 mt-24">
        <SectionHeading
          eyebrow="Find Your Fit"
          title={<>Which kitchen layout <span className="gold-text italic">is right for you?</span></>}
          subtitle="The shape of your kitchen decides how it works every single day. Here's the honest breakdown."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LAYOUT_GUIDE.map((l, i) => (
            <Reveal key={l.title} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-white/8 bg-coal/50 p-6 hover:border-gold/40 transition-colors">
                <h3 className="font-display text-xl text-cream">{l.title}</h3>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-gold">Best for: {l.best}</p>
                <p className="mt-3 text-sm text-sand/70 leading-relaxed">{l.why}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Category explorer */}
      <section className="mx-auto max-w-7xl px-6 mt-28">
        <SectionHeading
          eyebrow="Explore Concepts"
          title={<>See it. <span className="gold-text italic">Spec it. Own it.</span></>}
        />

        {/* Group tabs */}
        <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-3">
          {GROUPS.map((g) => (
            <button
              key={g.key}
              onClick={() => setGroup(g.key)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                group === g.key
                  ? "bg-gold text-ink"
                  : "border border-white/10 text-sand/70 hover:border-gold/50 hover:text-gold"
              }`}
            >
              <g.icon size={15} /> {g.key}
            </button>
          ))}
        </Reveal>

        <p className="mt-6 text-center text-sm text-sand/50 max-w-xl mx-auto">
          {GROUPS.find((g) => g.key === group)?.blurb}
        </p>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid gap-8 md:grid-cols-2"
          >
            {items.map((k) => (
              <article
                key={k.id}
                className="group rounded-3xl border border-white/8 bg-coal/50 overflow-hidden hover:border-gold/40 transition-colors duration-500"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-smoke">
                  <img
                    src={k.image}
                    alt={k.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full bg-ink/60 backdrop-blur-md border border-white/10 text-gold">
                      {k.recommendedFor}
                    </span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl text-cream">{k.title}</h3>
                  <p className="mt-3 text-sm text-sand/75 leading-relaxed">{k.description}</p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 text-sm">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sand/50">Finish</p>
                      <p className="mt-1 text-sand/80">{k.finish}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sand/50">Hardware</p>
                      <p className="mt-1 text-sand/80">{k.hardware}</p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {k.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-sand/75">
                        <Check size={15} className="mt-0.5 shrink-0 text-gold" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 mt-28 text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl text-cream text-balance">
            Found a favourite? <span className="gold-text italic">Let's build it.</span>
          </h2>
          <p className="mt-4 text-sand/70">
            Book a site visit — we'll measure your space and tailor any of these concepts to your home.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="btn-gold">Book Consultation <ArrowRight size={16} /></Link>
            <Link to="/signup" className="btn-ghost">Client Portal</Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
