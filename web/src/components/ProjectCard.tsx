import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import type { Project } from "../lib/api";

const CATEGORY_LABELS: Record<string, string> = {
  residential: "Residential",
  kitchen: "Kitchen",
  commercial: "Commercial",
  renovation: "Renovation",
};

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/portfolio/${project.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-coal">
          {project.images[0] ? (
            <img
              src={project.images[0]}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-smoke to-coal" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full bg-ink/60 backdrop-blur-md border border-white/10 text-gold">
              {project.space_type ?? CATEGORY_LABELS[project.category] ?? project.category}
            </span>
          </div>
          <div className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-gold text-ink flex items-center justify-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <ArrowUpRight size={18} />
          </div>
          <div className="absolute bottom-5 left-5 right-5">
            <h3 className="font-display text-2xl text-cream group-hover:text-gold-light transition-colors">
              {project.title}
            </h3>
            {project.location && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-sand/70">
                <MapPin size={12} /> {project.location}
              </p>
            )}
            {project.status === "ongoing" && (
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gold">● On site now</p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
