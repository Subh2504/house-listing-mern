
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";

import {
  House,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  LoaderCircle,
  AlertCircle,
  ShieldCheck,
  Sparkles,
  KeyRound,
  Heart,
} from "lucide-react";

function GoogleIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.24 5.48-4.76 7.18l7.73 6C44.42 38.04 46.98 31.9 46.98 24.55z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.78-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.91 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const res = await loginUser({
        email: form.email.trim(),
        password: form.password,
      });

      if (!res.token || !res.user) {
        throw new Error("Invalid login response");
      }

      signIn(res.user, res.token);

      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#F8F6F1]">

      <div className="grid lg:grid-cols-2 min-h-[calc(100vh-80px)]">

        {/* LEFT SIDE — LUXURY BRAND EXPERIENCE */}

        <section className="hidden lg:flex relative overflow-hidden bg-[#0B3536] min-h-[800px] flex-col justify-between p-12 xl:p-16">

          {/* Background Image */}

          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/images/login-luxury.jpg')",
            }}
          />

          {/* Gradient Overlay */}

          <div className="absolute inset-0 bg-gradient-to-b from-[#071F20]/80 via-[#0B3536]/30 to-[#071F20]/95" />

          {/* Decorative Border */}

          <div className="absolute inset-6 border border-[#D4AF77]/30 pointer-events-none" />

          {/* Brand */}

          <div className="relative z-10">

            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >
              <div className="w-12 h-12 border border-[#D4AF77]/60 rounded-xl flex items-center justify-center">

                <House
                  size={25}
                  strokeWidth={1.5}
                  className="text-[#D4AF77]"
                />

              </div>

              <div>
                <h2 className="text-white text-2xl font-serif tracking-wide">
                  HouseConnect
                </h2>

                <p className="text-[#D4AF77] text-[9px] uppercase tracking-[0.3em]">
                  Exceptional Living
                </p>
              </div>

            </Link>

          </div>

          {/* Editorial Content */}

          <div className="relative z-10">

            <div className="flex items-center gap-3 mb-6">

              <span className="w-10 h-px bg-[#D4AF77]" />

              <span className="text-[#D4AF77] text-xs uppercase tracking-[0.25em]">
                A higher standard of living
              </span>

            </div>

            <h2 className="font-serif text-5xl xl:text-6xl leading-tight text-white">

              Exceptional
              <br />
              spaces.

              <span className="block italic text-[#D4AF77] mt-2">
                Extraordinary lives.
              </span>

            </h2>

            <p className="max-w-md text-white/75 leading-relaxed mt-6 text-base">

              Discover remarkable properties, explore
              new possibilities and find a place that
              truly feels like yours.

            </p>

            {/* Brand Benefits */}

            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/20">

              {[
                {
                  icon: House,
                  label: "Explore properties",
                },
                {
                  icon: KeyRound,
                  label: "Manage listings",
                },
                {
                  icon: Heart,
                  label: "Find your home",
                },
              ].map(({ icon: Icon, label }) => (

                <div key={label}>

                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    className="text-[#D4AF77] mb-3"
                  />

                  <p className="text-white/80 text-xs">
                    {label}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* Bottom Branding */}

          <div className="relative z-10 flex items-center justify-between text-white/50 text-xs mt-12">

            <span>
              © {new Date().getFullYear()} HouseConnect
            </span>

            <span className="tracking-widest uppercase">
              Discover. Connect. Live.
            </span>

          </div>

        </section>

        {/* RIGHT SIDE — LOGIN EXPERIENCE */}

        <section className="relative flex items-center justify-center px-6 sm:px-12 py-12 lg:py-16">

          <div className="w-full max-w-[440px]">

            {/* Back to Home */}

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-[#0B3536] transition-colors mb-10"
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>

            {/* Brand Icon */}

            <div className="w-14 h-14 bg-[#0B3536] rounded-2xl flex items-center justify-center shadow-lg mb-7">

              <House
                size={27}
                strokeWidth={1.5}
                className="text-[#D4AF77]"
              />

            </div>

            {/* Heading */}

            <div className="mb-8">

              <div className="flex items-center gap-2 mb-3">

                <Sparkles
                  size={14}
                  className="text-[#A88850]"
                />

                <p className="uppercase text-[#98733D] text-[10px] font-semibold tracking-[0.25em]">
                  Your private space
                </p>

              </div>

              <h1 className="font-serif text-4xl sm:text-5xl text-[#0B3536] leading-tight">

                Welcome home
                <span className="text-[#A88850]">.</span>

              </h1>

              <p className="text-slate-500 text-sm mt-4 leading-relaxed">

                Sign in to your HouseConnect account
                and discover your next chapter.

              </p>

            </div>

            {/* Google Sign In — Future Integration */}

            <button
              type="button"
              disabled
              className="w-full flex items-center justify-center gap-3 bg-white border border-[#DDD8CE] rounded-xl py-3.5 text-sm font-medium text-[#172524] disabled:cursor-not-allowed disabled:opacity-70"
            >

              <GoogleIcon />

              Continue with Google

              <span className="text-[9px] uppercase tracking-wide text-[#98733D] bg-[#F2EBDD] rounded px-2 py-1">
                Soon
              </span>

            </button>

            {/* Divider */}

            <div className="flex items-center gap-4 my-7">

              <div className="flex-1 h-px bg-[#DED9CF]" />

              <span className="text-[10px] text-slate-400 uppercase tracking-widest">
                Or continue with email
              </span>

              <div className="flex-1 h-px bg-[#DED9CF]" />

            </div>

            {/* Error Message */}

            {error && (

              <div
                role="alert"
                className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm"
              >

                <AlertCircle
                  size={19}
                  className="shrink-0"
                />

                <span>{error}</span>

              </div>

            )}

            {/* Login Form */}

            <form
              onSubmit={submit}
              className="space-y-5"
              aria-busy={loading}
            >

              {/* Email Field */}

              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#0B3536] mb-2.5"
                >
                  Email address
                </label>

                <div className="flex items-center gap-3 bg-white border border-[#DDD8CE] rounded-xl px-4 focus-within:border-[#A88850] focus-within:ring-2 focus-within:ring-[#D4AF77]/20 transition-all duration-300">

                  <Mail
                    size={19}
                    strokeWidth={1.6}
                    className="text-[#A88850] shrink-0"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className="w-full min-w-0 bg-transparent outline-none py-4 text-sm text-[#172524] placeholder:text-slate-400"
                  />

                </div>

              </div>

              {/* Password Field */}

              <div>

                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[#0B3536] mb-2.5"
                >
                  Password
                </label>

                <div className="flex items-center gap-3 bg-white border border-[#DDD8CE] rounded-xl px-4 focus-within:border-[#A88850] focus-within:ring-2 focus-within:ring-[#D4AF77]/20 transition-all duration-300">

                  <LockKeyhole
                    size={19}
                    strokeWidth={1.6}
                    className="text-[#A88850] shrink-0"
                  />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className="w-full min-w-0 bg-transparent outline-none py-4 text-sm text-[#172524] placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    aria-pressed={showPassword}
                    className="text-slate-400 hover:text-[#0B3536] transition-colors p-1"
                  >

                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}

                  </button>

                </div>

              </div>

              {/* Submit Button */}

              <button
                type="submit"
                disabled={loading}
                className="group w-full flex items-center justify-center gap-3 bg-[#0B3536] hover:bg-[#16494A] text-white font-medium rounded-xl py-4 shadow-lg shadow-[#0B3536]/10 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >

                {loading ? (

                  <>
                    <LoaderCircle
                      size={20}
                      className="animate-spin"
                    />
                    Signing in...
                  </>

                ) : (

                  <>
                    Sign in to HouseConnect

                    <ArrowRight
                      size={19}
                      className="text-[#D4AF77] group-hover:translate-x-1 transition-transform"
                    />
                  </>

                )}

              </button>

            </form>

            {/* Registration */}

            <div className="text-center mt-8">

              <p className="text-sm text-slate-500">

                New to HouseConnect?{" "}

                <Link
                  to="/register"
                  className="font-semibold text-[#98733D] hover:text-[#0B3536] hover:underline underline-offset-4 transition-colors"
                >
                  Create an account
                </Link>

              </p>

            </div>

            {/* Footer */}

            <div className="mt-10 pt-6 border-t border-[#DED9CF]">

              <div className="flex items-center justify-center gap-2">

                <ShieldCheck
                  size={17}
                  strokeWidth={1.5}
                  className="text-[#A88850]"
                />

                <p className="text-xs text-slate-500">
                  Your account. Your personal space.
                </p>

              </div>

              <p className="text-center text-[10px] text-slate-400 tracking-[0.2em] uppercase mt-4">
                Discover · Connect · Live
              </p>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}
