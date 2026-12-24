import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { api, type Service } from "../lib/api";

interface FormValues {
  preferred_date?: string;
  details?: string;
}

export default function BookService() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, setValue } = useForm<FormValues>();

  useEffect(() => {
    api.getServices().then(setServices).catch(() => {});
  }, []);

  const service = services.find((s) => s.id === Number(serviceId));

  useEffect(() => {
    if (serviceId) setValue("preferred_date", "");
  }, [serviceId, setValue]);

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setError(null);
    try {
      await api.createBooking({
        service_id: Number(serviceId),
        preferred_date: data.preferred_date || null,
        details: data.details || null,
      });
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <CheckCircle2 size={64} className="mx-auto text-emerald-400" />
          <h1 className="mt-6 font-display text-3xl text-cream">Booking requested!</h1>
          <p className="mt-3 text-sand/70">
            We'll review your request and confirm shortly. Track progress in your dashboard.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button onClick={() => navigate("/dashboard")} className="btn-gold">Go to Dashboard</button>
            <Link to="/services" className="btn-ghost">More Services</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 pt-36 pb-28">
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-sand/60 hover:text-gold transition-colors mb-8">
        <ArrowLeft size={16} /> All services
      </Link>

      <h1 className="font-display text-4xl md:text-5xl text-cream">
        Book <span className="gold-text italic">{service?.name ?? "Service"}</span>
      </h1>
      <p className="mt-3 text-sand/70">
        {service?.description ?? "Tell us a bit about what you need and we'll get back to you."}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 rounded-3xl border border-white/8 bg-coal/50 p-8 space-y-6">
        <div>
          <label className="label">Preferred date (optional)</label>
          <input className="input" type="date" {...register("preferred_date")} />
        </div>
        <div>
          <label className="label">Project details</label>
          <textarea
            className="input min-h-[160px] resize-y"
            placeholder="Room size, location, style preferences, timeline, budget range..."
            {...register("details")}
          />
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button type="submit" disabled={loading || !serviceId} className="btn-gold w-full">
          {loading ? "Submitting..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}
