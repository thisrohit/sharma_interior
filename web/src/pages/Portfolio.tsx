import { useEffect, useMemo, useState } from "react";
import { api, type Project } from "../lib/api";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { SEO } from "../components/SEO";

const FILTERS = [
  { key: "all", label: "All Work" },
  { key: "residential", label: "Residential" },
  { key: "kitchen", label: "Kitchens" },
  { key: "commercial", label: "Commercial" },
  { key: "renovation", label: "Renovation" },
];

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getProjects(filter === "all" ? undefined : filter)
      .then(setProjects)
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, [filter]);

  const filtered = useMemo(() => projects, [projects]);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <SEO
        title="Interior Design Portfolio Guwahati — 1000+ Completed Projects | Sharma Interior"
        description="Browse Sharma Interior's completed projects across Guwahati, Assam — living rooms, bedrooms, kitchens, offices & commercial spaces designed and executed by our studio."
        path="/portfolio"
      />
      <SectionHeading
        eyebrow="Portfolio"
        title={<>Spaces we've <span className="gold-text italic">made ours.</span></>}
        subtitle="Living rooms, kitchens, offices and showrooms across Assam, Meghalaya and Arunachal — every space delivered end-to-end by our in-house team."
      />

      <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3 justify-center">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === f.key
                ? "bg-gold text-ink"
                : "border border-white/10 text-sand/70 hover:border-gold/50 hover:text-gold"
            }`}
          >
            {f.label}
          </button>
        ))}
      </Reveal>

      {loading ? (
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] rounded-2xl bg-coal animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="mt-20 text-center text-sand/60">No projects in this category yet.</p>
      ) : (
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
