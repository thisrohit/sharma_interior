import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../lib/auth";

const links = [
  { to: "/", label: "Home" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/services", label: "Services" },
  { to: "/estimator", label: "Estimator" },
  { to: "/room-visualizer", label: "Visualizer" },
  { to: "/about", label: "Studio" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/85 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent py-6"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <Link to="/" className="flex flex-col group">
          <span className="font-display text-2xl tracking-wide leading-none">
            Sharma<span className="gold-text"> Interior</span>
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-sand/50 group-hover:text-gold transition-colors mt-1">
            Design Studio &amp; Execution
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm text-cream/70 hover:text-gold transition-colors tracking-wide relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="text-xs font-semibold px-4 py-2 rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-ink transition-all"
            >
              Admin
            </Link>
          )}
          {user ? (
            <Link
              to="/dashboard"
              className="text-sm font-semibold px-5 py-2.5 rounded-full bg-gold text-ink hover:bg-gold-light transition-colors"
            >
              My Portal
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm text-cream/70 hover:text-cream transition-colors">
                Sign in
              </Link>
              <Link
                to="/signup"
                className="text-sm font-semibold px-5 py-2.5 rounded-full border border-gold/60 text-gold hover:bg-gold hover:text-ink transition-all"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden text-cream p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-ink/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="text-lg text-cream/80 hover:text-gold transition-colors flex items-center justify-between"
                >
                  {l.label} <ArrowUpRight size={16} className="text-gold/50" />
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                {user?.role === "admin" && (
                  <Link to="/admin" onClick={() => setOpen(false)} className="btn-ghost text-center">
                    Admin Panel
                  </Link>
                )}
                {user ? (
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="btn-gold text-center">
                    My Portal
                  </Link>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost text-center">
                      Sign in
                    </Link>
                    <Link to="/signup" onClick={() => setOpen(false)} className="btn-gold text-center">
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
