import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, CheckCircle2, Clock, Loader2, LogOut, ArrowRight } from "lucide-react";
import { api, type DashboardSummary } from "../lib/api";
import { useAuth } from "../lib/auth";
import { Reveal } from "../components/Reveal";

const STATUS_META: Record<string, { label: string; cls: string; Icon: typeof Clock }> = {
  pending: { label: "Pending", cls: "text-sand/70 bg-white/5 border-white/10", Icon: Clock },
  confirmed: { label: "Confirmed", cls: "text-sky-300 bg-sky-400/10 border-sky-400/20", Icon: CheckCircle2 },
  "in-progress": { label: "In Progress", cls: "text-gold bg-gold/10 border-gold/20", Icon: Loader2 },
  completed: { label: "Completed", cls: "text-emerald-300 bg-emerald-400/10 border-emerald-400/20", Icon: CheckCircle2 },
  cancelled: { label: "Cancelled", cls: "text-red-300 bg-red-400/10 border-red-400/20", Icon: Clock },
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getDashboard().then(setSummary).catch((e) => setError(e.message));
  }, []);

  if (error) {
    return <div className="min-h-screen pt-40 text-center text-red-400">{error}</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Client Portal</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl text-cream">
            Namaste, <span className="gold-text italic">{user?.name?.split(" ")[0]}</span>
          </h1>
          <p className="mt-2 text-sand/70">Here's what's happening with your projects.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/services" className="btn-gold">
            Book a Service <ArrowRight size={15} />
          </Link>
          <button onClick={logout} className="btn-ghost">
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: "Total Bookings", value: summary?.total_bookings ?? "—", icon: CalendarDays },
          { label: "Active", value: summary?.active_bookings ?? "—", icon: Clock },
          { label: "Completed", value: summary?.completed_bookings ?? "—", icon: CheckCircle2 },
        ].map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="rounded-2xl border border-white/8 bg-coal/50 p-7 flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                <s.icon size={20} />
              </div>
              <div>
                <p className="font-display text-3xl text-cream">{s.value}</p>
                <p className="text-xs uppercase tracking-wider text-sand/60 mt-0.5">{s.label}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="mt-16">
        <h2 className="font-display text-2xl text-cream mb-6">Recent Bookings</h2>
        {!summary ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-24 rounded-2xl bg-coal/60 animate-pulse" />
            ))}
          </div>
        ) : summary.recent_bookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center">
            <p className="text-sand/60">No bookings yet.</p>
            <Link to="/services" className="btn-gold mt-6 inline-flex">
              Explore Services
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {summary.recent_bookings.map((b) => {
              const meta = STATUS_META[b.status] ?? STATUS_META.pending;
              return (
                <Link
                  key={b.id}
                  to={`/bookings/${b.id}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/8 bg-coal/50 p-6 hover:border-gold/40 transition-all duration-300"
                >
                  <div>
                    <h3 className="font-display text-xl text-cream group-hover:text-gold-light transition-colors">
                      {b.service?.name ?? "Service"}
                    </h3>
                    <p className="mt-1 text-sm text-sand/60">
                      Booked {new Date(b.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                      {b.preferred_date && ` · Preferred: ${new Date(b.preferred_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`}
                    </p>
                  </div>
                  <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold ${meta.cls}`}>
                    <meta.Icon size={13} className={b.status === "in-progress" ? "animate-spin" : ""} />
                    {meta.label}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
