import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "../lib/auth";

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setError(null);
    try {
      await login(data.email, data.password);
      navigate("/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            <Sparkles size={13} /> Welcome back
          </p>
          <h1 className="mt-4 font-display text-4xl text-cream">Sign in to your portal</h1>
          <p className="mt-3 text-sm text-sand/70">
            Track your projects, bookings and design updates in one place.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-3xl border border-white/8 bg-coal/50 p-8 space-y-5">
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="you@email.com" {...register("email", { required: "Email is required" })} />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••" {...register("password", { required: "Password is required" })} />
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={loading} className="btn-gold w-full">
            {loading ? "Signing in..." : <>Sign In <ArrowRight size={16} /></>}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-sand/60">
          New to Sharma Interior?{" "}
          <Link to="/signup" className="text-gold hover:text-gold-light transition-colors font-semibold">
            Create an account
          </Link>
        </p>
        <p className="mt-8 text-center text-xs text-sand/40">
          Demo admin: admin@sharmainterior.com / admin123
        </p>
      </div>
    </div>
  );
}
