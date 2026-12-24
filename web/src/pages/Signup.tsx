import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "../lib/auth";

interface SignupForm {
  name: string;
  email: string;
  phone?: string;
  password: string;
}

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<SignupForm>();

  const onSubmit = async (data: SignupForm) => {
    setLoading(true);
    setError(null);
    try {
      await signup(data.name, data.email, data.password, data.phone);
      navigate("/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            <Sparkles size={13} /> Join the studio
          </p>
          <h1 className="mt-4 font-display text-4xl text-cream">Create your account</h1>
          <p className="mt-3 text-sm text-sand/70">
            Book services, track projects and see design updates — all in one portal.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-3xl border border-white/8 bg-coal/50 p-8 space-y-5">
          <div>
            <label className="label">Full name</label>
            <input className="input" placeholder="Priya Sharma" {...register("name", { required: "Name is required" })} />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="you@email.com" {...register("email", { required: "Email is required" })} />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Phone (optional)</label>
            <input className="input" placeholder="+91 ..." {...register("phone")} />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="Min 6 characters" {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } })} />
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={loading} className="btn-gold w-full">
            {loading ? "Creating account..." : <>Create Account <ArrowRight size={16} /></>}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-sand/60">
          Already have an account?{" "}
          <Link to="/login" className="text-gold hover:text-gold-light transition-colors font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
