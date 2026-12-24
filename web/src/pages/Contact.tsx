import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Send, MapPin, Phone, Mail, Clock } from "lucide-react";
import { api, type Service } from "../lib/api";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

interface FormValues {
  name: string;
  email: string;
  phone?: string;
  service_id?: string;
  message: string;
}

export default function Contact() {
  const [services, setServices] = useState<Service[]>([]);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();

  useEffect(() => {
    api.getServices().then(setServices).catch(() => {});
  }, []);

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setError(null);
    try {
      await api.createEnquiry({
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        service_id: data.service_id ? Number(data.service_id) : null,
        message: data.message,
      });
      setSent(true);
      reset();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-28">
      <SectionHeading
        eyebrow="Contact"
        title={<>Tell us about <span className="gold-text italic">your space.</span></>}
        subtitle="Fill the form or reach out directly — we reply within one business day."
      />

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_400px]">
        {/* Form */}
        <Reveal>
          <div className="rounded-3xl border border-white/8 bg-coal/50 p-8 md:p-10">
            {sent ? (
              <div className="py-16 text-center">
                <CheckCircle2 size={56} className="mx-auto text-emerald-400" />
                <h3 className="mt-6 font-display text-2xl text-cream">Enquiry received!</h3>
                <p className="mt-2 text-sand/70">
                  Thank you — our team will reach out shortly to discuss your project.
                </p>
                <button onClick={() => setSent(false)} className="btn-ghost mt-8">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label">Name *</label>
                    <input className="input" placeholder="Your name" {...register("name", { required: "Name is required" })} />
                    {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="label">Email *</label>
                    <input className="input" type="email" placeholder="you@email.com" {...register("email", { required: "Email is required" })} />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label">Phone</label>
                    <input className="input" placeholder="+91 ..." {...register("phone")} />
                  </div>
                  <div>
                    <label className="label">Service interested in</label>
                    <select className="input" {...register("service_id")}>
                      <option value="">General enquiry</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label">Tell us about your project *</label>
                  <textarea
                    className="input min-h-[140px] resize-y"
                    placeholder="Space size, location, timeline, budget range, what you're dreaming of..."
                    {...register("message", { required: "Please tell us a little about your project" })}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button type="submit" disabled={submitting} className="btn-gold w-full sm:w-auto">
                  {submitting ? "Sending..." : <>Send Enquiry <Send size={16} /></>}
                </button>
              </form>
            )}
          </div>
        </Reveal>

        {/* Info */}
        <Reveal delay={0.15}>
          <div className="space-y-5">
            {[
              { icon: MapPin, title: "Studio", text: "Sharma Interior, Flat 1403, Greentech Residency, Dharapur, Guwahati, Assam 781017" },
              { icon: Phone, title: "Phone", text: "+91 98649 07430 · Mon–Sat, 10am–7pm" },
              { icon: Mail, title: "Email", text: "sharmainterior@gmail.com" },
              { icon: Clock, title: "Service Area", text: "Assam · Meghalaya · Arunachal" },
            ].map((c) => (
              <div key={c.title} className="flex gap-4 rounded-2xl border border-white/8 bg-coal/40 p-6">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                  <c.icon size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-cream">{c.title}</h4>
                  <p className="mt-1 text-sm text-sand/70">{c.text}</p>
                </div>
              </div>
            ))}

            <div className="rounded-2xl overflow-hidden h-56 mt-4">
              <iframe
                title="Studio location"
                src="https://www.google.com/maps?q=Greentech+Residency+Dharapur+Guwahati&output=embed"
                className="h-full w-full border-0 grayscale-[30%]"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
