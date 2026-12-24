import { Link } from "react-router-dom";
import { Award, Users, HeartHandshake, ArrowRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Counter } from "../components/Marquee";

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

const TEAM = [
  { name: "Arjun Sharma", role: "Founder & Principal Designer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Meera Krishnan", role: "Head of Interiors", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { name: "Kabir Anand", role: "Execution Lead", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { name: "Sana Qureshi", role: "Styling & Finishes", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
];

export default function About() {
  return (
    <div className="pt-36 pb-28">
      {/* Intro */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2 items-center">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Our Studio"
              title={<>Born in Bengaluru.<br /><span className="gold-text italic">Raised on details.</span></>}
            />
            <div className="mt-8 space-y-5 text-sand/80 leading-relaxed">
              <p>
                Sharma Interior started in 2014 with a single belief: most interior companies sell
                you a look, but forget to build a life around it. We do both.
              </p>
              <p>
                Today our 25-person studio handles everything from a single modular kitchen to
                full commercial fit-outs — always with the same obsession: materials that age
                gracefully, joins that disappear, and spaces that feel inevitable.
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
                <p className="font-display text-4xl"><Counter to={12} suffix="+" /></p>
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

      {/* Team */}
      <div className="mx-auto max-w-7xl px-6 mt-32">
        <SectionHeading eyebrow="The People" title={<>The minds behind <span className="gold-text italic">the magic.</span></>} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <div className="group">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] bg-coal">
                  <img
                    src={m.img}
                    alt={m.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h4 className="mt-4 font-display text-lg text-cream">{m.name}</h4>
                <p className="text-xs text-gold/80 uppercase tracking-wider">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
