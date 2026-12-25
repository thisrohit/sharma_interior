import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, Sparkles, Ruler, ShieldCheck, Leaf, Users } from "lucide-react";
import { api, type Project } from "../lib/api";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Marquee, Counter } from "../components/Marquee";
import { SEO } from "../components/SEO";

const HERO_IMG =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=80";

const SERVICES_STRIP = [
  "Living Rooms & Bedrooms",
  "Balconies & Studies",
  "Modular Kitchens",
  "Office Spaces",
  "Car Showrooms",
  "Retail Showrooms",
  "Home Renovations",
  "Full Home Interiors",
];

const COMPLETED_AREAS = [
  "Greentech Residency, Dharapur",
  "Proptech Heights",
  "Maligaon",
  "Geetanagar",
  "Zoo Road",
  "Kahilipara",
  "Boragaon",
  "Tihu",
  "Bijaynagar",
  "Mirza",
];

const PROCESS = [
  {
    step: "01",
    title: "Discover",
    text: "We visit your space, understand how you live, and uncover what the space should become.",
  },
  {
    step: "02",
    title: "Design",
    text: "Concepts, 3D walkthroughs and material palettes — refined with you until it's unmistakably yours.",
  },
  {
    step: "03",
    title: "Deliver",
    text: "Precision execution, weekly site updates and a final handover that's as smooth as the design.",
  },
];

const TESTIMONIALS = [
  {
    quote: "Sharma Interior turned our 3BHK at Greentech Residency into something we never imagined. Every room feels like it was always meant to be this way.",
    name: "Ananya & Vikram Das",
    role: "Greentech Residency, Dharapur",
  },
  {
    quote: "Our café's Instagram is basically their portfolio. Footfall doubled within two months of opening — the space does the marketing.",
    name: "Rohan Mehta",
    role: "Specialty Café, Uzan Bazar",
  },
  {
    quote: "On time, on budget, and the weekly site updates kept us in the loop every single week. Rare to find a team this honest.",
    name: "Priya Sharma",
    role: "Maligaon, Guwahati",
  },
];

export default function Home() {
  const [featured, setFeatured] = useState<Project[]>([]);
  const [recent, setRecent] = useState<Project[]>([]);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.3]);

  useEffect(() => {
    api.getFeaturedProjects().then(setFeatured).catch(() => {});
    api
      .getProjects()
      .then((all) => setRecent(all.filter((p) => p.status !== "ongoing").slice(0, 8)))
      .catch(() => {});
  }, []);

  return (
    <div>
      <SEO
        title="Interior Designer in Guwahati | Sharma Interior — Residential, Commercial & Renovation"
        description="Sharma Interior is Guwahati's premium interior design studio. Residential interiors, modular kitchens, false ceilings, wardrobes, commercial fit-outs & home renovation across Assam, Meghalaya & Arunachal Pradesh."
      />
      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img src={HERO_IMG} alt="Luxury interior" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.4em] text-gold">
              <Sparkles size={14} /> Interior Design Studio — Guwahati, Assam
            </p>
            <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-cream text-balance">
              Spaces that
              <br />
              <span className="gold-text italic">breathe luxury.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sand/80 text-lg leading-relaxed">
              For over 30 years, Sharma Interior has crafted homes, kitchens and workplaces
              across Assam, Meghalaya and Arunachal Pradesh — design, execution and styling
              under one roof.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/portfolio" className="btn-gold">
                View Portfolio <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-ghost">
                Book a Consultation
              </Link>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sand/50"
        >
          <ArrowDown size={20} />
        </motion.div>
      </section>

      {/* MARQUEE */}
      <Marquee speed={28} className="border-y border-white/5 bg-coal/60 py-5">
        {SERVICES_STRIP.map((s) => (
          <span key={s} className="mx-8 font-display text-xl text-sand/60 italic flex items-center gap-8">
            {s} <span className="text-gold not-italic text-sm">✦</span>
          </span>
        ))}
      </Marquee>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Selected Work"
            title={<>Work that <span className="gold-text italic">speaks for itself.</span></>}
          />
          <Reveal delay={0.15}>
            <Link to="/portfolio" className="btn-ghost">
              All Projects <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* RECENTLY COMPLETED */}
      <section className="border-y border-white/5 bg-coal/30">
        <div className="mx-auto max-w-7xl px-6 py-28">
          <SectionHeading
            eyebrow="Recently Completed"
            title={<>1000+ interiors delivered.<br /><span className="gold-text italic">Across every corner of the city.</span></>}
            subtitle="From full-home makeovers in Greentech Residency and Proptech Heights to single-room revamps in Maligaon, Geetanagar, Zoo Road and beyond."
          />

          <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-2.5">
            {COMPLETED_AREAS.map((area) => (
              <span
                key={area}
                className="px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-xs font-medium text-sand/80"
              >
                {area}
              </span>
            ))}
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recent.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-white/5 bg-coal/30">
        <div className="mx-auto max-w-7xl px-6 py-28">
          <SectionHeading
            eyebrow="How We Work"
            title={<>Three steps. <span className="gold-text italic">Zero compromises.</span></>}
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.12}>
                <div className="group relative h-full rounded-2xl border border-white/8 bg-ink/60 p-8 hover:border-gold/40 transition-colors duration-500 overflow-hidden">
                  <span className="font-display text-6xl text-gold/15 group-hover:text-gold/30 transition-colors">
                    {p.step}
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-cream">{p.title}</h3>
                  <p className="mt-3 text-sm text-sand/70 leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS + VALUES */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=80"
                alt="Interior detail"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex gap-8">
                {[
                  { icon: Ruler, label: "1000+", sub: "Projects Delivered" },
                  { icon: ShieldCheck, label: "30+ yrs", sub: "Of Craft" },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={sub} className="flex items-center gap-3">
                    <Icon className="text-gold" size={22} />
                    <div>
                      <p className="font-display text-2xl text-cream">{label}</p>
                      <p className="text-[11px] uppercase tracking-wider text-sand/60">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Why Sharma"
              title={<>Design is easy.<br /><span className="gold-text italic">Execution is everything.</span></>}
            />
            <div className="mt-10 space-y-8">
              {[
                {
                  icon: ShieldCheck,
                  title: "Trust matters — we build it once",
                  text: "Your home is built once and lived in for decades. We treat every project like our own family's — no shortcuts, no compromises.",
                },
                {
                  icon: Users,
                  title: "500+ skilled hands on deck",
                  text: "A dedicated workforce of carpenters, electricians, painters and finishers — mobilised fast, supervised closely, and finished on time.",
                },
                {
                  icon: Ruler,
                  title: "Millimetre-perfect site work",
                  text: "In-house execution team with a QC checklist on every visit. What you approve is what you get.",
                },
                {
                  icon: Leaf,
                  title: "Sustainable materials & transparent pricing",
                  text: "Premium finishes that last decades, fixed quotations, milestone billing and weekly photo updates. No surprise invoices.",
                },
              ].map((f, i) => (
                <Reveal key={f.title} delay={i * 0.1}>
                  <div className="flex gap-5">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                      <f.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-cream">{f.title}</h4>
                      <p className="mt-1 text-sm text-sand/70 leading-relaxed">{f.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* counters */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-14">
          {[
            { to: 1000, suffix: "+", label: "Projects Completed" },
            { to: 98, suffix: "%", label: "Client Satisfaction" },
            { to: 30, suffix: "+", label: "Years of Craft" },
            { to: 500, suffix: "+", label: "Skilled Workforce" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-5xl gold-text">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-sand/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-white/5 bg-coal/30">
        <div className="mx-auto max-w-7xl px-6 py-28">
          <SectionHeading eyebrow="Kind Words" title={<>Clients who <span className="gold-text italic">stayed for years.</span></>} />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.12}>
                <figure className="h-full rounded-2xl border border-white/8 bg-ink/60 p-8 flex flex-col">
                  <span className="font-display text-5xl text-gold/30 leading-none">"</span>
                  <blockquote className="mt-2 flex-1 text-sand/80 leading-relaxed">{t.quote}</blockquote>
                  <figcaption className="mt-6">
                    <p className="font-semibold text-cream">{t.name}</p>
                    <p className="text-xs text-gold/70 uppercase tracking-wider">{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        <div className="relative mx-auto max-w-4xl px-6 py-32 text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl leading-tight text-cream text-balance">
              Your dream space is <span className="gold-text italic">one conversation away.</span>
            </h2>
            <p className="mt-6 text-sand/70 max-w-lg mx-auto">
              Tell us about your project — we'll bring sketches, ideas and honest advice to the table.
            </p>
            <div className="mt-10 flex justify-center gap-4 flex-wrap">
              <Link to="/signup" className="btn-gold">Start Your Project <ArrowRight size={16} /></Link>
              <Link to="/estimator" className="btn-ghost">Estimate Cost</Link>
              <Link to="/contact" className="btn-ghost">Send an Enquiry</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
