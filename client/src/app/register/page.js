"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Briefcase,
  Building2,
  Sparkles,
} from "lucide-react";
import { apiRequest } from "../../lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    apiRequest("/api/auth/register", "POST", { name, email, password, role })
      .then((result) => {
        if (result.token || result.data || result.success) {
          setSuccess("Account created! Redirecting to login...");
          setTimeout(() => {
            router.push("/login");
          }, 900);
        } else {
          setError(result.message || "Could not create account.");
          setLoading(false);
        }
      })
      .catch(() => {
        setError("Cannot connect to the server.");
        setLoading(false);
      });
  }

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50/70 flex items-center justify-center px-4 py-12 lg:py-16">
      <div className="w-full max-w-5xl grid lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/10">
        {/* ---------- Left Brand Panel (Deep Navy) ---------- */}
        <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between bg-slate-950 text-white p-10 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-600/30 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles size={13} />
              Get started free
            </span>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight leading-tight">
              Launch your next{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                career move
              </span>
            </h1>

            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Create a free account to apply for verified jobs with your PDF
              resume—or post openings and hire top talent in minutes.
            </p>

            <ul className="mt-8 space-y-3.5 text-sm text-slate-200">
              {[
                "100% free for job seekers",
                "Apply and track status in real time",
                "Dedicated dashboard for recruiters",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 size={17} className="text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative pt-8 border-t border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <Briefcase size={18} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">JobPortal</p>
              <p className="text-xs text-slate-400">
                Trusted by candidates & recruiters
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Right Form Panel ---------- */}
        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-7">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Create account
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Join JobPortal in less than a minute.
              </p>
            </div>

            {error && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium flex items-center gap-2.5">
                <AlertCircle size={17} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selector Cards */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-2">
                  I am joining as a
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("candidate")}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex items-center gap-3 ${
                      role === "candidate"
                        ? "border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20"
                        : "border-slate-200 bg-slate-50 hover:bg-white"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        role === "candidate"
                          ? "bg-blue-600 text-white"
                          : "bg-white text-slate-500 border border-slate-200"
                      }`}
                    >
                      <Briefcase size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900">
                        Candidate
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        Looking for a job
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("recruiter")}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex items-center gap-3 ${
                      role === "recruiter"
                        ? "border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-500/20"
                        : "border-slate-200 bg-slate-50 hover:bg-white"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        role === "recruiter"
                          ? "bg-indigo-600 text-white"
                          : "bg-white text-slate-500 border border-slate-200"
                      }`}
                    >
                      <Building2 size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900">
                        Recruiter
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        Hiring talent
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Full name
                </label>
                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-11 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-7 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-600">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-blue-600 hover:text-blue-700 hover:underline transition"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
