"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  MapPin,
  Calendar,
  ArrowUpRight,
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  Sparkles,
  FileText,
  AlertCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const avatarGradients = [
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-violet-500 to-purple-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-500",
];

const STATUS_CONFIG = {
  shortlisted: {
    label: "Shortlisted",
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    icon: CheckCircle2,
  },
  pending: {
    label: "Pending",
    classes: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
    icon: Clock,
  },
  rejected: {
    label: "Rejected",
    classes: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
    icon: XCircle,
  },
};

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const token =
          typeof window !== "undefined" ? localStorage.getItem("token") : null;
        if (!token) {
          setError("Please log in to view your applications.");
          setLoading(false);
          return;
        }

        const res = await fetch(`${API_URL}/api/applications/my`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.message || "Could not load your applications.");
        } else {
          setApplications(data.data || data || []);
        }
      } catch {
        setError("Network error. Make sure the backend is running.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const stats = useMemo(() => {
    const counts = { total: applications.length, pending: 0, shortlisted: 0, rejected: 0 };
    applications.forEach((app) => {
      const s = (app.status || "pending").toLowerCase();
      if (s === "shortlisted") counts.shortlisted += 1;
      else if (s === "rejected") counts.rejected += 1;
      else counts.pending += 1;
    });
    return counts;
  }, [applications]);

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const job = app.job || app.jobId || {};
      const status = (app.status || "pending").toLowerCase();

      if (statusFilter !== "all" && status !== statusFilter) return false;

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const text = `${job.title || ""} ${job.company || ""} ${job.location || ""}`.toLowerCase();
        if (!text.includes(q)) return false;
      }

      return true;
    });
  }, [applications, statusFilter, search]);

  return (
    <div className="min-h-screen bg-slate-50/70 pb-20">
      {/* ---------- Deep Navy Editorial Header ---------- */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-12 lg:py-16">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles size={13} />
              Candidate Dashboard
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              My{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Applications
              </span>
            </h1>
            <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
              Track every job you&apos;ve applied to and stay updated on your application status in real time.
            </p>
          </div>

          <Link
            href="/jobs"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm font-bold shadow-lg shadow-blue-600/30 hover:shadow-blue-500/45 hover:-translate-y-0.5 transition shrink-0"
          >
            Browse more jobs <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-10 space-y-6">
        {/* ---------- Stats Strip ---------- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Applied", value: stats.total, color: "text-slate-900", icon: FileText, iconBg: "bg-blue-50 text-blue-600" },
            { label: "Shortlisted", value: stats.shortlisted, color: "text-emerald-600", icon: CheckCircle2, iconBg: "bg-emerald-50 text-emerald-600" },
            { label: "Pending", value: stats.pending, color: "text-amber-600", icon: Clock, iconBg: "bg-amber-50 text-amber-600" },
            { label: "Rejected", value: stats.rejected, color: "text-rose-600", icon: XCircle, iconBg: "bg-rose-50 text-rose-600" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className={`mt-1 text-3xl font-extrabold tracking-tight ${item.color}`}>
                    {item.value}
                  </p>
                </div>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                  <Icon size={20} />
                </div>
              </div>
            );
          })}
        </div>

        {/* ---------- Filter & Search Bar ---------- */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "all", label: "All" },
              { key: "shortlisted", label: "Shortlisted" },
              { key: "pending", label: "Pending" },
              { key: "rejected", label: "Rejected" },
            ].map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setStatusFilter(tab.key)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or company..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* ---------- Applications List ---------- */}
        {loading ? (
          <div className="bg-white rounded-3xl border border-slate-200 py-20 text-center text-slate-500">
            <Loader2 size={28} className="animate-spin mx-auto text-blue-600" />
            <p className="mt-3 text-sm font-medium">Loading your applications...</p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-3xl border border-slate-200 py-16 px-6 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertCircle size={26} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">{error}</h3>
            <Link
              href="/login"
              className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition"
            >
              Go to Login
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 py-20 px-6 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
              <Briefcase size={26} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              {applications.length === 0 ? "No applications yet" : "No matching applications"}
            </h3>
            <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
              {applications.length === 0
                ? "Start exploring open positions and apply with your resume in minutes."
                : "Try switching your status tab or clearing your search."}
            </p>
            <Link
              href="/jobs"
              className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
            >
              Find Jobs
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {filtered.map((app) => {
              const job = app.job || app.jobId || {};
              const companyName = job.company || "Hiring Company";
              const gradient =
                avatarGradients[companyName.charCodeAt(0) % avatarGradients.length];
              const statusKey = (app.status || "pending").toLowerCase();
              const statusInfo = STATUS_CONFIG[statusKey] || STATUS_CONFIG.pending;
              const StatusIcon = statusInfo.icon;
              const appliedDate = app.createdAt
                ? new Date(app.createdAt).toLocaleDateString("en-GB")
                : "Recently";
              const jobType = job.jobType || job.type || "Full-time";

              return (
                <div
                  key={app._id}
                  className="group bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:shadow-blue-900/5 hover:border-blue-300/80 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  {/* Left: Avatar + Job Info */}
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} text-white text-xl font-extrabold flex items-center justify-center shadow-md shrink-0`}
                    >
                      {companyName.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                        {job.title || "Role unavailable"}
                      </h3>
                      <p className="text-sm font-semibold text-slate-600">
                        {companyName}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={13} className="text-slate-400" />
                          {job.location || "Remote"}
                        </span>
                        <span className="inline-flex items-center gap-1 capitalize">
                          <Briefcase size={13} className="text-slate-400" />
                          {jobType}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={13} className="text-slate-400" />
                          Applied {appliedDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Status Badge + View Job CTA */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 md:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold ${statusInfo.classes}`}
                    >
                      <StatusIcon size={14} />
                      {statusInfo.label}
                    </span>

                    {job._id && (
                      <Link
                        href={`/jobs/${job._id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-blue-600 transition"
                      >
                        View job
                        <ArrowUpRight size={14} />
                      </Link>
                    )}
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
