import { useState } from "react";
import { registerUser } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";

import {
  House,
  UserRound,
  Mail,
  LockKeyhole,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const passwordLength = Array.from(form.password).length;
  const passwordBytes = new TextEncoder().encode(
    form.password
  ).length;

  const passwordsMatch =
    form.confirmPassword !== "" &&
    form.password === form.confirmPassword;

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

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (passwordLength < 15) {
      setError("Password must contain at least 15 characters.");
      return;
    }

    if (passwordBytes > 72) {
      setError("Password must not exceed 72 bytes.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      if (!res.user?.id) {
        throw new Error("Registration failed.");
      }

      navigate("/login", { replace: true });

    } catch (err) {
      setError(
        err.message || "Unable to register. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  const inputWrapper =
    "flex items-center gap-3 border border-slate-200 rounded-xl px-4 focus-within:ring-2 focus-within:ring-teal-500 transition";

  const inputStyle =
    "w-full min-w-0 bg-transparent outline-none py-3.5 text-slate-700";

  const labelStyle =
    "block text-sm font-medium text-[#0D3436] mb-2";

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#F5F8F7] flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-lg">

        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-8 sm:p-10">

          {/* Brand Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-[#0D3436] flex items-center justify-center">
              <House
                size={32}
                strokeWidth={1.8}
                className="text-[#D4B47B]"
              />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#0D3436]">
              Create your account
            </h1>

            <p className="text-slate-500 text-sm mt-2">
              Discover, save and manage properties with HouseConnect.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 mb-5 text-sm"
            >
              <AlertCircle size={19} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={submit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label htmlFor="name" className={labelStyle}>
                Full name
              </label>

              <div className={inputWrapper}>
                <UserRound
                  size={20}
                  className="text-teal-600 shrink-0"
                />

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className={inputStyle}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelStyle}>
                Email address
              </label>

              <div className={inputWrapper}>
                <Mail
                  size={20}
                  className="text-teal-600 shrink-0"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className={inputStyle}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className={labelStyle}>
                Password
              </label>

              <div className={inputWrapper}>
                <LockKeyhole
                  size={20}
                  className="text-teal-600 shrink-0"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className={inputStyle}
                  aria-describedby="password-help"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="text-slate-400 hover:text-[#0D3436]"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {/* Password Length Indicator */}
              <div className="mt-3">

                <div className="flex gap-1.5">
                  {[5, 10, 15, 20].map((length) => (
                    <div
                      key={length}
                      className={`h-1.5 flex-1 rounded-full transition-all ${
                        passwordLength >= length
                          ? passwordLength < 15
                            ? "bg-amber-500"
                            : "bg-teal-600"
                          : "bg-slate-100"
                      }`}
                    />
                  ))}
                </div>

                <p
                  id="password-help"
                  className="text-xs text-slate-500 mt-2"
                >
                  Use at least 15 characters, within 72 bytes.
                </p>

                {passwordLength >= 15 && passwordBytes <= 72 && (
                  <p className="flex items-center gap-1 text-xs text-teal-700 mt-2">
                    <CheckCircle2 size={14} />
                    Password meets length requirements
                  </p>
                )}

              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className={labelStyle}
              >
                Confirm password
              </label>

              <div className={inputWrapper}>
                <ShieldCheck
                  size={20}
                  className="text-teal-600 shrink-0"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword ? "text" : "password"
                  }
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className={inputStyle}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirmation password"
                      : "Show confirmation password"
                  }
                  className="text-slate-400 hover:text-[#0D3436]"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {form.confirmPassword && (
                <p
                  className={`text-xs mt-2 ${
                    passwordsMatch
                      ? "text-teal-700"
                      : "text-red-600"
                  }`}
                >
                  {passwordsMatch
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#0D3436] hover:bg-[#145557] text-white font-medium rounded-xl py-3.5 transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />
                  Creating account...
                </>
              ) : (
                <>
                  Create account
                  <ArrowRight size={19} />
                </>
              )}
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500">
              Already have an account?{" "}

              <Link
                to="/login"
                className="font-semibold text-teal-700 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>

        </div>

      </div>

    </main>
  );
}