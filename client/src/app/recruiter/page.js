"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Users,
  Pencil,
  Trash2,
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  Search,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { apiRequest } from "../../lib/api";

const avatarGradients = [
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-violet-500 to-purple-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-500",
];

function formatSalary(n) {
  if (!n || n <= 0) return "Not disclosed";
  return "$" + Number(n).toLocaleString();
}

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiRequest("/api/my-jobs")
      .then((result) => {
        if (result.data) {
          setJobs(result.data);
        } else {
          setError(result.message || "Could not load your jobs.");
        }
      })
      .catch(() => setError("Cannot connect to the server."))
      .finally(() => setLoading(false));
  }, []);

  function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    apiRequest("/api/jobs/" + id, "DELETE").then((result) => {
      if (result.message === "Job deleted successfully") {
        setJobs((prev) => prev.filter((job) => job._id !== id));
      } else {
        alert(result.message || "Could not delete job.");
      }
    });
  }

  const filteredJobs = useMemo(() => {
    if (!search.trim()) return jobs;
    const q = search.trim().toLowerCase();
    return jobs.filter((job) =>
      `${job.title || ""} ${job.company || ""} ${job.location || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [jobs, search]);

  const remoteCount = useMemo(
    () =>
      jobs.filter(
        (j) =>
          (j.type || "").toLowerCase() === "remote" ||
          (j.location || "").toLowerCase().includes("remote")
      ).length,
    [jobs]
  );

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
              Recruiter Studio
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              My{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Posted Jobs
              </span>
            </h1>
            <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
              Manage your open positions, review incoming candidates, and update
              listings in one place.
            </p>
          </div>

          <Link
            href="/recruiter/new"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm font-bold shadow-lg shadow-blue-600/30 hover:shadow-blue-500/45 hover:-translate-y-0.5 transition shrink-0"
          >
            <Plus size={18} /> Post a new job
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-10 space-y-6">
        {/* ---------- Stats Strip ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Listings
              </p>
              <p className="mt-1 text-3xl font-extrabold text-slate-900">
                {jobs.length}
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Briefcase size={20} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Remote Roles
              </p>
              <p className="mt-1 text-3xl font-extrabold text-emerald-600">
                {remoteCount}
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <MapPin size={20} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                On-site / Hybrid
              </p>
              <p className="mt-1 text-3xl font-extrabold text-indigo-600">
                {Math.max(0, jobs.length - remoteCount)}
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Calendar size={20} />
            </div>
          </div>
        </div>

        {/* ---------- Search Bar ---------- */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 shadow-sm flex items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your job listings..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition"
            />
          </div>
          <p className="hidden sm:block text-xs font-semibold text-slate-500 pr-2">
            Showing {filteredJobs.length} of {jobs.length}
          </p>
        </div>

        {/* ---------- Jobs List ---------- */}
        {loading ? (
          <div className="bg-white rounded-3xl border border-slate-200 py-20 text-center text-slate-500">
            <Loader2 size={28} className="animate-spin mx-auto text-blue-600" />
            <p className="mt-3 text-sm font-medium">Loading your jobs...</p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-3xl border border-slate-200 py-16 px-6 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertCircle size={26} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">{error}</h3>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 py-20 px-6 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
              <Briefcase size={26} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              {jobs.length === 0
                ? "You have not posted any job yet"
                : "No matching jobs found"}
            </h3>
            <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
              {jobs.length === 0
                ? "Post your first opening and start receiving applications right away."
                : "Try clearing your search keyword."}
            </p>
            <Link
              href="/recruiter/new"
              className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
            >
              <Plus size={16} /> Post a job
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredJobs.map((job) => {
              const companyName = job.company || "Company";
              const gradient =
                avatarGradients[
                  companyName.charCodeAt(0) % avatarGradients.length
                ];
              const postedDate = job.createdAt
                ? new Date(job.createdAt).toLocaleDateString("en-GB")
                : "Recently";

              return (
                <div
                  key={job._id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:shadow-blue-900/5 hover:border-blue-300/80 transition-all duration-200 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  {/* Left Info */}
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} text-white text-xl font-extrabold flex items-center justify-center shadow-md shrink-0`}
                    >
                      {companyName.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 truncate">
                        {job.title}
                      </h3>
                      <p className="text-sm font-semibold text-slate-600">
                        {companyName}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={13} className="text-slate-400" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1 capitalize">
                          <Briefcase size={13} className="text-slate-400" />
                          {job.type}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <DollarSign size={13} className="text-slate-400" />
                          {formatSalary(job.salary)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={13} className="text-slate-400" />
                          {postedDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <Link
                      href={"/recruiter/applicants/" + job._id}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition"
                    >
                      <Users size={14} />
                      Applicants
                    </Link>

                    <Link
                      href={"/recruiter/edit/" + job._id}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition"
                    >
                      <Pencil size={14} />
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(job._id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-600 hover:text-white transition cursor-pointer"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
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
