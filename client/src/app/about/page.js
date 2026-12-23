import Link from "next/link";
import {
  Briefcase,
  Target,
  ShieldCheck,
  Zap,
  Users,
  ArrowRight,
  CheckCircle2,
  Building2,
} from "lucide-react";

export const metadata = {
  title: "About Us | JobPortal",
  description:
    "Learn how JobPortal connects skilled professionals with top companies worldwide.",
};

const values = [
  {
    icon: Target,
    title: "Precision Matching",
    text: "Smart filters and structured job listings help candidates skip the noise and find roles that genuinely fit their skills.",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    icon: Zap,
    title: "Fast & Transparent",
    text: "Apply in minutes with your resume and track every application in real time—from pending review to shortlisted.",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: ShieldCheck,
    title: "Built on Trust",
    text: "Verified companies, role-based dashboards, and a clean experience designed to respect both candidates and recruiters.",
    gradient: "from-violet-500 to-purple-600",
  },
];

const stats = [
  { value: "44+", label: "Active job openings" },
  { value: "5+", label: "Hiring companies" },
  { value: "100%", label: "Free for candidates" },
  { value: "24/7", label: "Real-time tracking" },
];

export default function AboutPage() {
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-20 lg:py-28">
        <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] rounded-full bg-blue-600/25 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[26rem] h-[26rem] rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-blue-300">
            <Briefcase size={14} />
            About JobPortal
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Connecting great talent with{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              ambitious teams
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            JobPortal is a modern hiring platform built to make job hunting and
            recruiting simple, transparent, and fast—for both candidates chasing
            their next role and companies building great teams.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition"
            >
              Explore Jobs <ArrowRight size={17} />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 border border-white/15 text-white font-semibold hover:bg-white/20 transition"
            >
              Join JobPortal
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Stats Strip ---------- */}
      <section className="max-w-6xl mx-auto px-4 -mt-10 relative z-10">
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          {stats.map((s) => (
            <div key={s.label} className="p-7 text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Our Mission ---------- */}
      <section className="max-w-7xl mx-auto px-4 py-20 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-700 text-xs font-semibold uppercase tracking-wider">
            Our Mission
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Making hiring clear from the first click to the final offer
          </h2>
          <p className="mt-5 text-slate-600 leading-7">
            Too many job boards feel cluttered, outdated, and full of dead ends.
            We built JobPortal to strip away the friction: candidates get a
            clean place to discover roles and actually know where their
            application stands, while recruiters get a focused dashboard to post
            jobs and shortlist top applicants in minutes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Users size={22} />
            </div>
            <h3 className="mt-4 font-bold text-slate-900">For Candidates</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                One-click resume applications
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                Live status tracking
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                Daily job alerts
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Building2 size={22} />
            </div>
            <h3 className="mt-4 font-bold text-slate-900">For Recruiters</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" />
                Post roles in under a minute
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" />
                Manage all applicants easily
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" />
                Shortlist with a single click
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Core Values ---------- */}
      <section className="bg-slate-50/70 border-y border-slate-200/70 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-700 text-xs font-semibold uppercase tracking-wider">
              What Drives Us
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Built around clarity and speed
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="bg-white rounded-2xl border border-slate-200/90 p-7 hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.gradient} text-white flex items-center justify-center shadow-lg`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {v.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Bottom CTA ---------- */}
      <section className="max-w-7xl mx-auto px-4 pt-20 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 border border-white/10 text-white p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-slate-900/20">
          <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-blue-500/30 blur-3xl pointer-events-none" />
          <div className="relative text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to get started?
            </h2>
            <p className="mt-2.5 text-slate-300 max-w-lg">
              Create your free account today—whether you&apos;re searching for
              your dream role or hiring your next teammate.
            </p>
          </div>
          <Link
            href="/register"
            className="relative shrink-0 px-8 py-3.5 rounded-full bg-white text-slate-900 font-bold hover:bg-blue-50 hover:shadow-lg transition"
          >
            Create free account
          </Link>
        </div>
      </section>
    </div>
  );
}
