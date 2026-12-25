import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-coal/40">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl">
            Sharma<span className="gold-text"> Interior</span>
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold/70 mt-1.5">
            Design Studio &amp; Execution
          </p>
          <p className="mt-4 text-sand/70 max-w-sm leading-relaxed">
            Design beyond spaces. We craft interiors that feel like home — whether it's a villa,
            a café, or the office you dream about.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-sand/70 hover:text-gold hover:border-gold/50 transition-all"
                aria-label="Social link"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-5">Explore</h4>
          <ul className="space-y-3 text-sm text-sand/70">
            {[
              ["/", "Home"],
              ["/portfolio", "Portfolio"],
              ["/services", "Services"],
              ["/about", "Our Studio"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-gold transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-5">Get in touch</h4>
          <ul className="space-y-3 text-sm text-sand/70">
            <li className="flex items-center gap-3"><Phone size={14} className="text-gold" /> +91 98649 07430</li>
            <li className="flex items-center gap-3"><Mail size={14} className="text-gold" /> sharmainterior@gmail.com</li>
            <li className="flex items-center gap-3"><MapPin size={14} className="text-gold" /> Flat 1403, Greentech Residency, Dharapur, Guwahati</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-sand/40">
        © {new Date().getFullYear()} Sharma Interior. All rights reserved.
      </div>
    </footer>
  );
}
