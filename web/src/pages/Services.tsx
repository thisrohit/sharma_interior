import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { api, type Service } from "../lib/api";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { ServiceIcon } from "../components/ServiceIcon";
import { useAuth } from "../lib/auth";
import { SEO } from "../components/SEO";

const SHOWCASE_LINKS: Record<string, string> = {
  "interior-design": "/showcase/interior-design",
  "modular-kitchen": "/modular-kitchen",
  "false-ceiling": "/showcase/false-ceiling-lighting",
  "wardrobe-storage": "/showcase/wardrobe-storage",
  "home-renovation": "/showcase/home-renovation",
  "commercial-fitout": "/showcase/commercial-fitout",
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    api.getServices().then(setServices).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <SEO
        title="Interior Design Services Guwahati — Modular Kitchen, False Ceiling, Wardrobes | Sharma Interior"
        description="Complete interior services in Guwahati & North East India: modular kitchens, false ceiling & lighting, wardrobes, TV units, home renovation, commercial fit-outs. Free estimates."
        path="/services"
      />
      <SectionHeading
        eyebrow="What We Do"
        title={<>Every detail,<br /><span className="gold-text italic">one roof.</span></>}
        subtitle="Full-service interior studio — design, execution and styling under one contract, one point of accountability."
      />

      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 0.1}>
            <div className="group relative h-full rounded-2xl border border-white/8 bg-coal/50 p-8 overflow-hidden hover:border-gold/40 transition-all duration-500">
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gold/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-ink transition-colors duration-500">
                <ServiceIcon name={s.icon} />
              </div>
              <h3 className="mt-6 font-display text-2xl text-cream">{s.name}</h3>
              <p className="mt-3 text-sm text-sand/70 leading-relaxed flex-1">{s.description}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-semibold text-gold/80 uppercase tracking-wider">{s.price_range}</span>
                {SHOWCASE_LINKS[s.slug] ? (
                  <Link
                    to={SHOWCASE_LINKS[s.slug]}
                    className="inline-flex items-center gap-1.5 text-sm text-gold hover:text-gold-light transition-colors font-semibold"
                  >
                    Explore designs <ArrowUpRight size={15} />
                  </Link>
                ) : (
                  <Link
                    to={user ? `/book/${s.id}` : "/signup"}
                    className="inline-flex items-center gap-1.5 text-sm text-cream/70 group-hover:text-gold transition-colors"
                  >
                    {user ? "Book now" : "Get started"} <ArrowUpRight size={15} />
                  </Link>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-20">
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=80"
            alt="Interior styling"
            loading="lazy"
            className="h-[420px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-lg px-8 md:px-14">
              <h3 className="font-display text-3xl md:text-4xl text-cream">
                Not sure where to start?
              </h3>
              <p className="mt-4 text-sand/80 leading-relaxed">
                Book a free 30-minute consultation. We'll assess your space and tell you honestly
                what's possible — even if you don't hire us.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/contact" className="btn-gold">
                  Book Free Consultation <ArrowRight size={16} />
                </Link>
                <Link to="/estimator" className="btn-ghost">
                  Estimate Cost
                </Link>
                <Link to="/room-visualizer" className="btn-ghost">
                  Room Visualizer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
