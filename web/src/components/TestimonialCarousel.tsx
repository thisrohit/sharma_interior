import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { api, type Testimonial } from "../lib/api";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={15}
          className={i < rating ? "fill-gold text-gold" : "text-white/15"}
        />
      ))}
    </div>
  );
}

export function TestimonialCarousel() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    api.getTestimonials().then(setItems).catch(() => {});
  }, []);

  const go = useCallback(
    (d: number) => {
      if (items.length === 0) return;
      setDir(d);
      setIndex((i) => (i + d + items.length) % items.length);
    },
    [items.length]
  );

  if (items.length === 0) return null;
  const t = items[index];
  const avg = (items.reduce((s, x) => s + x.rating, 0) / items.length).toFixed(1);

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -60 }),
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Client Stories</p>
          <h3 className="mt-2 font-display text-3xl text-cream">What our clients say</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-1.5 text-sm text-sand/70">
            <Star size={15} className="fill-gold text-gold" /> {avg} overall
          </span>
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-cream/70 hover:border-gold/60 hover:text-gold transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-cream/70 hover:border-gold/60 hover:text-gold transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="relative min-h-[280px] sm:min-h-[260px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.figure
            key={t.id}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 rounded-2xl border border-white/8 bg-coal/60 p-8 md:p-12 flex flex-col"
          >
            <Quote size={28} className="text-gold/40" />
            <blockquote className="mt-4 flex-1 text-sand/85 leading-relaxed text-lg">
              "{t.text}"
            </blockquote>
            <figcaption className="mt-8 border-t border-white/5 pt-6">
              <Stars rating={t.rating} />
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="font-semibold text-cream text-lg">{t.name}</p>
                <p className="text-xs text-gold/80 uppercase tracking-wider">{t.flat_detail}</p>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* dots */}
      <div className="mt-6 flex justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
            aria-label={`Go to testimonial ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-gold" : "w-3 bg-white/15 hover:bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}
