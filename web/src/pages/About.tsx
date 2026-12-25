import { useState } from "react";
import { Link } from "react-router-dom";
import { Award, Users, HeartHandshake, ArrowRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Counter } from "../components/Marquee";
import { SEO } from "../components/SEO";

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Client-first, always",
    text: "We say no when a material won't last. We'd rather lose a project than our name.",
  },
  {
    icon: Award,
    title: "Craft over trends",
    text: "Timeless palettes, honest materials, joinery you can feel. Trends fade; good interiors don't.",
  },
  {
    icon: Users,
    title: "One team, zero blame game",
    text: "Designers, contractors and stylists under one roof — one contract, one throat to choke (politely).",
  },
];

function FounderPhoto() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-smoke to-coal">
        <span className="font-display text-8xl text-gold/30">AS</span>
      </div>
    );
  }
  return (
    <img
      src="/team/arun-sharma.jpg"
      alt="Arun Sharma, Founder & Principal Designer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

export default function About() {
  return (
    <div className="pt-36 pb-28">
      <SEO
        title="About Arun Sharma — Founder & Principal Designer | Sharma Interior Guwahati"
        description="Meet Arun Sharma, founder of Sharma Interior — 30+ years designing luxury residential and commercial interiors across Assam, Meghalaya & Arunachal Pradesh."
        path="/about"
      />
      {/* Intro */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2 items-center">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Our Studio"
              title={<>Born in Guwahati.<br /><span className="gold-text italic">Raised on details.</span></>}
            />
            <div className="mt-8 space-y-5 text-sand/80 leading-relaxed">
              <p>
                Sharma Interior was founded by Arun Sharma over three decades ago with a single
                belief: most interior companies sell you a look, but forget to build a life
                around it. We do both.
              </p>
              <p>
                Today our studio handles everything from a single modular kitchen to full
                commercial fit-outs — across Guwahati, Assam, Meghalaya and Arunachal Pradesh —
                always with the same obsession: materials that age gracefully, joins that
                disappear, and spaces that feel inevitable.
              </p>
            </div>
            <Link to="/contact" className="btn-gold mt-10">Work With Us <ArrowRight size={16} /></Link>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80"
                  alt="Sharma Interior studio"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 hidden md:block rounded-2xl bg-gold text-ink px-8 py-6 shadow-2xl">
                <p className="font-display text-4xl"><Counter to={30} suffix="+" /></p>
                <p className="text-xs font-semibold uppercase tracking-wider mt-1">Years of Craft</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Values */}
      <div className="mx-auto max-w-7xl px-6 mt-32">
        <SectionHeading eyebrow="What Drives Us" title={<>Principles that <span className="gold-text italic">outlive trends.</span></>} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.12}>
              <div className="h-full rounded-2xl border border-white/8 bg-coal/50 p-8 hover:border-gold/40 transition-colors duration-500">
                <v.icon className="text-gold" size={26} />
                <h3 className="mt-5 font-display text-xl text-cream">{v.title}</h3>
                <p className="mt-3 text-sm text-sand/70 leading-relaxed">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Founder */}
      <div className="mx-auto max-w-7xl px-6 mt-32">
        <SectionHeading eyebrow="The Founder" title={<>The mind behind <span className="gold-text italic">the magic.</span></>} />
        <div className="mt-14 grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <div className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-coal max-w-md mx-auto lg:mx-0 w-full">
              <FounderPhoto />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-display text-3xl text-cream">Arun Sharma</p>
                <p className="text-xs text-gold uppercase tracking-[0.25em] mt-1">Founder & Principal Designer</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-5 text-sand/80 leading-relaxed">
              <p>
                In 1995, Arun Sharma didn't start with a showroom — he started on site, as a
                carpenter. He learned the trade the hard way: identifying the right material
                for every surface, and getting edge and corner joins so precise they never
                chip, never snag, never hurt a hand.
              </p>
              <p>
                Over three decades he mastered colour contrast, modular design, and the clean
                glass-and-steel language of corporate offices. That same obsession with the
                detail you touch — the corner, the edge, the join — is why Sharma Interior's
                work still looks brand-new years after handover.
              </p>
              <p className="text-cream font-medium">
                "A home is built once. It should be built right — every single time."
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: "Est. 1995", sub: "Started as a carpenter" },
                { label: "1000+", sub: "Projects delivered" },
                { label: "30+ yrs", sub: "Of hands-on craft" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-gold/20 bg-gold/5 px-5 py-3">
                  <p className="font-display text-xl gold-text">{s.label}</p>
                  <p className="text-[11px] text-sand/60">{s.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
