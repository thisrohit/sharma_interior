import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">{eyebrow}</span>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-cream text-balance max-w-3xl">
        {title}
      </h2>
      {subtitle && <p className="text-sand/80 max-w-xl leading-relaxed">{subtitle}</p>}
    </Reveal>
  );
}
