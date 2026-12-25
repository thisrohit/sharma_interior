import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../lib/auth";
import {
  api,
  type AdminStats,
  type Booking,
  type Enquiry,
  type EstimateRequest,
  type Testimonial,
  type User,
} from "../lib/api";
import { Reveal } from "../components/Reveal";
import {
  Users,
  Mail,
  CalendarDays,
  MessageSquareQuote,
  FolderKanban,
  LayoutGrid,
  ShieldCheck,
  Calculator,
} from "lucide-react";

const ENQUIRY_STATUSES = ["new", "contacted", "closed"];
const BOOKING_STATUSES = ["pending", "confirmed", "in-progress", "completed", "cancelled"];

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function Admin() {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [estimates, setEstimates] = useState<EstimateRequest[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"enquiries" | "bookings" | "estimates" | "users" | "testimonials">("enquiries");

  const load = useCallback(async () => {
    try {
      const [s, e, b, u, t, est] = await Promise.all([
        api.getAdminStats(),
        api.getAdminEnquiries(),
        api.getAdminBookings(),
        api.getAdminUsers(),
        api.getAdminTestimonials(),
        api.getAdminEstimates(),
      ]);
      setStats(s);
      setEnquiries(e);
      setBookings(b);
      setUsers(u);
      setTestimonials(t);
      setEstimates(est);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load admin data");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen pt-48 text-center">
        <ShieldCheck size={48} className="mx-auto text-gold/50" />
        <p className="mt-4 font-display text-2xl text-cream">Admin access only</p>
        <p className="mt-2 text-sand/60 text-sm">Sign in with an admin account to view this page.</p>
      </div>
    );
  }

  if (error) {
    return <div className="min-h-screen pt-40 text-center text-red-400">{error}</div>;
  }

  const statCards = [
    { label: "Total Users", value: stats?.users, icon: Users },
    { label: "Enquiries", value: stats?.enquiries, sub: `${stats?.new_enquiries ?? 0} new`, icon: Mail },
    { label: "Bookings", value: stats?.bookings, sub: `${stats?.pending_bookings ?? 0} pending`, icon: CalendarDays },
    { label: "Testimonials", value: stats?.testimonials, icon: MessageSquareQuote },
    { label: "Estimates", value: stats?.estimates, icon: Calculator },
    { label: "Projects", value: stats?.projects, icon: FolderKanban },
    { label: "Services", value: stats?.services, icon: LayoutGrid },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Admin Panel</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl text-cream">Dashboard</h1>
          <p className="mt-2 text-sand/70">Signed in as {user?.name} · {user?.email}</p>
        </div>
        <button onClick={load} className="btn-ghost self-start">Refresh</button>
      </div>

      {/* Stats */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <div className="rounded-2xl border border-white/8 bg-coal/50 p-5">
              <s.icon size={18} className="text-gold" />
              <p className="mt-3 font-display text-3xl text-cream">{s.value ?? "—"}</p>
              <p className="text-[11px] uppercase tracking-wider text-sand/60 mt-1">{s.label}</p>
              {s.sub && <p className="text-[11px] text-gold/70 mt-0.5">{s.sub}</p>}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-12 flex gap-2 border-b border-white/10 overflow-x-auto">
        {(
          [
            ["enquiries", `Enquiries (${enquiries.length})`],
            ["bookings", `Bookings (${bookings.length})`],
            ["estimates", `Estimates (${estimates.length})`],
            ["users", `Users (${users.length})`],
            ["testimonials", `Testimonials (${testimonials.length})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
              tab === key ? "border-gold text-gold" : "border-transparent text-sand/60 hover:text-cream"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "enquiries" && (
          <div className="space-y-3">
            {enquiries.length === 0 && <Empty text="No enquiries yet." />}
            {enquiries.map((e) => (
              <div key={e.id} className="rounded-2xl border border-white/8 bg-coal/50 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-cream">{e.name} <span className="text-sand/50 font-normal">· {e.email}</span></p>
                    {e.phone && <p className="text-sm text-sand/60">{e.phone}</p>}
                    <p className="mt-2 text-sm text-sand/80 leading-relaxed">{e.message}</p>
                    <p className="mt-2 text-xs text-sand/40">{fmtDate(e.created_at)}</p>
                  </div>
                  <select
                    value={e.status}
                    onChange={async (ev) => {
                      await api.updateEnquiryStatus(e.id, ev.target.value);
                      load();
                    }}
                    className="input !w-auto !py-1.5 text-xs"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "bookings" && (
          <div className="space-y-3">
            {bookings.length === 0 && <Empty text="No bookings yet." />}
            {bookings.map((b) => (
              <div key={b.id} className="rounded-2xl border border-white/8 bg-coal/50 p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-cream">#{b.id} · {b.service?.name ?? "Service"}</p>
                  <p className="text-sm text-sand/60">
                    User #{b.user_id} · {fmtDate(b.created_at)}
                    {b.preferred_date && ` · Preferred ${fmtDate(b.preferred_date)}`}
                  </p>
                  {b.details && <p className="mt-1 text-sm text-sand/70 line-clamp-2">{b.details}</p>}
                </div>
                <select
                  value={b.status}
                  onChange={async (ev) => {
                    await api.updateBookingStatus(b.id, ev.target.value);
                    load();
                  }}
                  className="input !w-auto !py-1.5 text-xs"
                >
                  {BOOKING_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}

        {tab === "estimates" && (
          <div className="space-y-3">
            {estimates.length === 0 && <Empty text="No estimates yet." />}
            {estimates.map((e) => (
              <div key={e.id} className="rounded-2xl border border-white/8 bg-coal/50 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-cream">{e.scope}</p>
                    <p className="text-sm text-sand/60">
                      {e.tier} · {e.area.toLocaleString("en-IN")} sq.ft. · {e.timeline} · {fmtDate(e.created_at)}
                    </p>
                    {e.addons.length > 0 && (
                      <p className="mt-1 text-xs text-gold/70">Add-ons: {e.addons.join(", ")}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-display text-xl gold-text">₹{(e.total / 100000).toFixed(2)}L</p>
                    <p className="text-xs text-sand/50 line-through">mkt ₹{(e.market_total / 100000).toFixed(2)}L</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "users" && (
          <div className="rounded-2xl border border-white/8 bg-coal/50 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-sand/50">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-white/5 last:border-0">
                    <td className="px-6 py-4 text-cream">{u.name}</td>
                    <td className="px-6 py-4 text-sand/70">{u.email}</td>
                    <td className="px-6 py-4 text-sand/70">{u.phone ?? "—"}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${u.role === "admin" ? "bg-gold/15 text-gold" : "bg-white/5 text-sand/70"}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sand/60">{fmtDate(u.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "testimonials" && (
          <div className="space-y-3">
            {testimonials.length === 0 && <Empty text="No testimonials yet." />}
            {testimonials.map((t) => (
              <div key={t.id} className="rounded-2xl border border-white/8 bg-coal/50 p-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < t.rating ? "text-gold" : "text-white/15"}>★</span>
                  ))}
                </div>
                <p className="mt-2 text-sm text-sand/80 leading-relaxed">"{t.text}"</p>
                <p className="mt-2 text-xs text-sand/50">
                  {t.name} · {t.flat_detail} · {fmtDate(t.created_at)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="text-center text-sand/50 py-10 text-sm">{text}</p>;
}
