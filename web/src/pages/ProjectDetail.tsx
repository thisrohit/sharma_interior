import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { api, type ProjectDetail } from "../lib/api";
import { TestimonialCarousel } from "../components/TestimonialCarousel";

const CATEGORY_LABELS: Record<string, string> = {
  residential: "Residential",
  kitchen: "Kitchen",
  commercial: "Commercial",
  renovation: "Renovation",
};

const STATUS_META: Record<string, { icon: typeof Clock; label: string; cls: string }> = {
  planned: { icon: Clock, label: "Planned", cls: "text-sand/60" },
  "in-progress": { icon: Loader2, label: "In Progress", cls: "text-gold" },
  completed: { icon: CheckCircle2, label: "Completed", cls: "text-emerald-400" },
};

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api
      .getProject(slug)
      .then(setProject)
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <div className="min-h-screen pt-40 pb-24 mx-auto max-w-5xl px-6 animate-pulse space-y-6"><div className="h-8 w-48 bg-coal rounded" /><div className="h-[60vh] bg-coal rounded-3xl" /></div>;
  }
  if (!project) {
    return (
      <div className="min-h-screen pt-48 text-center">
        <p className="font-display text-3xl">Project not found.</p>
        <Link to="/portfolio" className="btn-ghost mt-6">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="pt-24">
      <div className="mx-auto max-w-6xl px-6 pb-28">
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm text-sand/60 hover:text-gold transition-colors mb-8">
          <ArrowLeft size={16} /> All projects
        </Link>

        {/* Gallery */}
        <div className="relative rounded-3xl overflow-hidden aspect-[16/9] bg-coal">
          {project.images.map((img, i) => (
            <motion.img
              key={img + i}
              src={img}
              alt={project.title}
              initial={false}
              animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.05 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ))}
          <div className="absolute top-5 left-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full bg-ink/60 backdrop-blur-md border border-white/10 text-gold">
              {project.space_type ?? CATEGORY_LABELS[project.category] ?? project.category}
            </span>
          </div>
        </div>
        {project.images.length > 1 && (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {project.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`shrink-0 w-28 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                  active === i ? "border-gold" : "border-transparent opacity-50 hover:opacity-80"
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <h1 className="font-display text-4xl md:text-5xl text-cream">{project.title}</h1>
            {project.location && (
              <p className="mt-3 flex items-center gap-2 text-sm text-sand/70">
                <MapPin size={15} className="text-gold" /> {project.location}
              </p>
            )}
            <p className="mt-6 text-sand/80 leading-relaxed text-lg">{project.description}</p>

            {/* Timeline */}
            {project.updates.length > 0 && (
              <div className="mt-14">
                <h3 className="font-display text-2xl text-cream mb-8">Project Journey</h3>
                <div className="space-y-0">
                  {project.updates.map((u, i) => {
                    const meta = STATUS_META[u.status] ?? STATUS_META["in-progress"];
                    const Icon = meta.icon;
                    return (
                      <div key={u.id} className="flex gap-5">
                        <div className="flex flex-col items-center">
                          <div className={`w-10 h-10 rounded-full border flex items-center justify-center ${meta.cls} border-current/30 bg-coal`}>
                            <Icon size={16} className={u.status === "in-progress" ? "animate-spin" : ""} style={{ animationDuration: "3s" }} />
                          </div>
                          {i < project.updates.length - 1 && <div className="w-px flex-1 bg-white/10 my-2" />}
                        </div>
                        <div className="pb-8">
                          <p className="font-semibold text-cream">{u.title}</p>
                          <p className="mt-1 text-sm text-sand/70 leading-relaxed">{u.description}</p>
                          <p className="mt-2 text-xs text-sand/40 uppercase tracking-wider">{meta.label}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* CTA card */}
          <aside>
            <div className="sticky top-28 rounded-2xl border border-gold/20 bg-coal/60 p-8">
              <h3 className="font-display text-2xl text-cream">Love this look?</h3>
              <p className="mt-2 text-sm text-sand/70">
                We can recreate this style for your space — or design something entirely your own.
              </p>
              <Link to="/contact" className="btn-gold w-full mt-6">Start a Project</Link>
              <Link to="/signup" className="btn-ghost w-full mt-3">Client Portal</Link>
            </div>
          </aside>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <TestimonialCarousel />
        </div>
      </div>
    </div>
  );
}
