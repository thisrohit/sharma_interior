import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { api, type Booking } from "../lib/api";

const STATUS_META: Record<string, { label: string; cls: string; Icon: typeof Clock }> = {
  pending: { label: "Pending Review", cls: "text-sand/70 bg-white/5 border-white/10", Icon: Clock },
  confirmed: { label: "Confirmed", cls: "text-sky-300 bg-sky-400/10 border-sky-400/20", Icon: CheckCircle2 },
  "in-progress": { label: "In Progress", cls: "text-gold bg-gold/10 border-gold/20", Icon: Loader2 },
  completed: { label: "Completed", cls: "text-emerald-300 bg-emerald-400/10 border-emerald-400/20", Icon: CheckCircle2 },
  cancelled: { label: "Cancelled", cls: "text-red-300 bg-red-400/10 border-red-400/20", Icon: Clock },
};

export default function BookingDetail() {
  const { id } = useParams();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    api
      .getBooking(Number(id))
      .then(setBooking)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="min-h-screen pt-40 pb-24 mx-auto max-w-3xl px-6 space-y-6 animate-pulse"><div className="h-10 w-64 bg-coal rounded" /><div className="h-64 bg-coal rounded-3xl" /></div>;
  }
  if (error || !booking) {
    return (
      <div className="min-h-screen pt-40 text-center">
        <p className="font-display text-2xl text-cream">{error ?? "Booking not found"}</p>
        <Link to="/dashboard" className="btn-ghost mt-6">Back to Dashboard</Link>
      </div>
    );
  }

  const meta = STATUS_META[booking.status] ?? STATUS_META.pending;

  return (
    <div className="mx-auto max-w-3xl px-6 pt-32 pb-24">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-sand/60 hover:text-gold transition-colors mb-8">
        <ArrowLeft size={16} /> Dashboard
      </Link>

      <div className="rounded-3xl border border-white/8 bg-coal/50 p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Booking #{booking.id}</p>
            <h1 className="mt-2 font-display text-3xl md:text-4xl text-cream">
              {booking.service?.name ?? "Service"}
            </h1>
            <p className="mt-2 text-sm text-sand/60">
              Requested {new Date(booking.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              {booking.preferred_date && ` · Preferred: ${new Date(booking.preferred_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`}
            </p>
          </div>
          <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold ${meta.cls}`}>
            <meta.Icon size={13} className={booking.status === "in-progress" ? "animate-spin" : ""} />
            {meta.label}
          </span>
        </div>

        {booking.details && (
          <div className="mt-8 rounded-2xl bg-ink/60 border border-white/5 p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sand/60 mb-2">Your brief</h3>
            <p className="text-sand/80 leading-relaxed whitespace-pre-wrap">{booking.details}</p>
          </div>
        )}
      </div>

      {/* Updates timeline */}
      <div className="mt-10">
        <h2 className="font-display text-2xl text-cream mb-8">Progress Updates</h2>
        {booking.updates.length === 0 ? (
          <p className="text-sand/60 text-sm">
            No updates yet — our team is reviewing your request. Check back soon.
          </p>
        ) : (
          <div className="space-y-0">
            {booking.updates.map((u, i) => {
              const um = STATUS_META[u.status] ?? STATUS_META["in-progress"];
              return (
                <div key={u.id} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full border flex items-center justify-center bg-coal ${um.cls}`}>
                      <um.Icon size={16} className={u.status === "in-progress" ? "animate-spin" : ""} style={{ animationDuration: "3s" }} />
                    </div>
                    {i < booking.updates.length - 1 && <div className="w-px flex-1 bg-white/10 my-2" />}
                  </div>
                  <div className="pb-8">
                    <p className="font-semibold text-cream">{u.title}</p>
                    <p className="mt-1 text-sm text-sand/70 leading-relaxed">{u.description}</p>
                    <p className="mt-2 text-xs text-sand/40 uppercase tracking-wider">
                      {new Date(u.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
