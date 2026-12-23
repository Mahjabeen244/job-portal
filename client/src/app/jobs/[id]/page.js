"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  Building2,
  Clock,
  Share2,
  Bookmark,
  CheckCircle2,
  UploadCloud,
  FileText,
  X,
  Send,
  ShieldCheck,
  Loader2,
  Sparkles,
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

export default function JobDetailsPage() {
  const { id } = useParams();
  const applyRef = useRef(null);
  const fileInputRef = useRef(null);

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Save & Share UI
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  // Application form
  const [coverLetter, setCoverLetter] = useState("");
  const [resume, setResume] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [applyStatus, setApplyStatus] = useState("idle"); // idle | success | error
  const [applyMessage, setApplyMessage] = useState("");

  useEffect(() => {
    async function loadJob() {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/jobs/${id}`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.message || "Job not found.");
        } else {
          setJob(data.data || data);
        }
      } catch {
        setError("Could not load job details. Make sure the backend is running.");
      } finally {
        setLoading(false);
      }
    }
    if (id) loadJob();
  }, [id]);

  // Check if job is saved in localStorage
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem("saved_jobs") || "[]");
      setTimeout(() => setSaved(list.includes(id)), 0);
    } catch {}
  }, [id]);

  const toggleSave = () => {
    try {
      const list = JSON.parse(localStorage.getItem("saved_jobs") || "[]");
      const updated = list.includes(id)
        ? list.filter((item) => item !== id)
        : [...list, id];
      localStorage.setItem("saved_jobs", JSON.stringify(updated));
      setSaved(updated.includes(id));
    } catch {}
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      setApplyStatus("error");
      setApplyMessage("Please upload a PDF file only.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setApplyStatus("error");
      setApplyMessage("Resume must be smaller than 2 MB.");
      return;
    }
    setResume(file);
    setApplyStatus("idle");
    setApplyMessage("");
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!resume) {
      setApplyStatus("error");
      setApplyMessage("Please upload your PDF resume before applying.");
      return;
    }

    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      setApplyStatus("error");
      setApplyMessage("Please log in as a candidate to apply for this job.");
      return;
    }

    setSubmitting(true);
    setApplyStatus("idle");
    setApplyMessage("");

    try {
      const formData = new FormData();
      formData.append("jobId", id);
      formData.append("coverLetter", coverLetter);
      formData.append("resume", resume);

      const res = await fetch(`${API_URL}/api/jobs/${id}/apply`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setApplyStatus("error");
        setApplyMessage(data.message || "Could not submit application.");
      } else {
        setApplyStatus("success");
        setApplyMessage(
          "Application submitted! Track your status in My Applications."
        );
        setCoverLetter("");
        setResume(null);
      }
    } catch {
      setApplyStatus("error");
      setApplyMessage("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 text-slate-500">
        <Loader2 size={32} className="animate-spin text-blue-600" />
        <p className="mt-3 text-sm font-medium">Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
          <AlertCircle size={30} />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-slate-900">
          {error || "Job not found"}
        </h2>
        <p className="mt-2 text-sm text-slate-500 max-w-sm">
          This listing may have been removed or the link might be incorrect.
        </p>
        <Link
          href="/jobs"
          className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition"
        >
          <ArrowLeft size={16} /> Back to jobs
        </Link>
      </div>
    );
  }

  const companyName = job.company || "Hiring Company";
  const gradient =
    avatarGradients[companyName.charCodeAt(0) % avatarGradients.length];
  const postedDate = job.createdAt
    ? new Date(job.createdAt).toLocaleDateString("en-GB")
    : "Recently";
  const salaryText = job.salary
    ? typeof job.salary === "number"
      ? `$${job.salary.toLocaleString()}`
      : job.salary
    : "Not disclosed";
  const jobType = job.jobType || job.type || "Full-time";
  const recruiterName =
    job.createdBy?.name || job.recruiter?.name || "Verified Recruiter";

  return (
    <div className="min-h-screen bg-slate-50/70 pb-16">
      {/* ---------- Deep Navy Editorial Hero ---------- */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-10 pb-16 lg:pb-20">
        <div className="absolute -top-28 -left-28 w-[28rem] h-[28rem] rounded-full bg-blue-600/25 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[24rem] h-[24rem] rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition mb-8"
          >
            <ArrowLeft size={16} /> Back to all jobs
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} text-white text-3xl font-extrabold flex items-center justify-center shadow-2xl shrink-0 border border-white/15`}
              >
                {companyName.charAt(0).toUpperCase()}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-xs font-semibold capitalize">
                    <Briefcase size={12} /> {jobType}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 text-xs font-semibold">
                    <Sparkles size={12} /> Actively hiring
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                  {job.title}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-medium text-white">
                    <Building2 size={15} className="text-blue-400" />
                    {companyName}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={15} className="text-blue-400" />
                    {job.location || "Remote"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={15} className="text-blue-400" />
                    Posted {postedDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Actions */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={toggleSave}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition cursor-pointer ${
                  saved
                    ? "bg-blue-600/25 border-blue-400/50 text-blue-200"
                    : "bg-white/10 border-white/15 text-white hover:bg-white/20"
                }`}
              >
                <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
                {saved ? "Saved" : "Save"}
              </button>

              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-sm font-semibold text-white hover:bg-white/20 transition cursor-pointer"
              >
                <Share2 size={16} />
                {copied ? "Link copied!" : "Share"}
              </button>

              <button
                onClick={() =>
                  applyRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm font-bold shadow-lg shadow-blue-600/30 hover:shadow-blue-500/45 hover:-translate-y-0.5 transition cursor-pointer"
              >
                Apply now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Main Two-Column Content ---------- */}
      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10 grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-6">
          {/* Job Description Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-sm">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-blue-600 to-indigo-600" />
              Job description
            </h2>

            <p className="mt-4 text-slate-600 leading-8 whitespace-pre-line text-[15px]">
              {job.description}
            </p>

            {/* Highlights Grid */}
            <div className="mt-8 pt-7 border-t border-slate-100 grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                  What we value
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {[
                    "Clear communication and teamwork",
                    "Ownership and attention to detail",
                    "Willingness to learn and grow",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="text-emerald-500 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                  Role highlights
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {[
                    "Direct application to the hiring team",
                    "Real-time application status tracking",
                    `${job.location || "Remote"} · ${jobType}`,
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="text-blue-500 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Upgraded Application Form Card */}
          <div
            ref={applyRef}
            className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm scroll-mt-24"
          >
            <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 px-7 sm:px-9 py-6 text-white">
              <h2 className="text-xl font-extrabold">Apply for this job</h2>
              <p className="mt-1 text-sm text-slate-300">
                Submit your resume and a quick note to the team at {companyName}.
              </p>
            </div>

            <form onSubmit={handleApply} className="p-7 sm:p-9 space-y-6">
              {applyStatus === "success" ? (
                <div className="py-8 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    Application submitted!
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
                    {applyMessage}
                  </p>
                  <Link
                    href="/my-applications"
                    className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition"
                  >
                    View My Applications
                  </Link>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">
                      Cover letter
                    </label>
                    <textarea
                      rows={4}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder={`Tell ${companyName} why you're a great fit for ${job.title}...`}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">
                      Resume (PDF, max 2 MB) *
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="application/pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {resume ? (
                      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-blue-50/70 border border-blue-200">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                            <FileText size={20} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate">
                              {resume.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {(resume.size / 1024 / 1024).toFixed(2)} MB · PDF
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setResume(null)}
                          className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 flex items-center justify-center transition cursor-pointer"
                        >
                          <X size={15} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full py-10 px-6 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:bg-blue-50/40 hover:border-blue-400 transition flex flex-col items-center justify-center text-center group cursor-pointer"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <UploadCloud size={24} />
                        </div>
                        <p className="mt-3 text-sm font-bold text-slate-900">
                          Click to upload your resume
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          PDF only, maximum file size 2 MB
                        </p>
                      </button>
                    )}
                  </div>

                  {applyStatus === "error" && applyMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium flex items-center gap-2">
                      <AlertCircle size={16} className="shrink-0" />
                      {applyMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Submitting application...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Submit application
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>
        </div>

        {/* RIGHT STICKY SIDEBAR */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          {/* Job Summary Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-7 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-900 pb-4 border-b border-slate-100">
              Job summary
            </h3>

            <div className="mt-5 space-y-4">
              {[
                {
                  icon: DollarSign,
                  label: "Salary",
                  value: salaryText,
                  color: "bg-emerald-50 text-emerald-600",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: job.location || "Remote",
                  color: "bg-blue-50 text-blue-600",
                },
                {
                  icon: Briefcase,
                  label: "Job type",
                  value: jobType,
                  color: "bg-violet-50 text-violet-600",
                },
                {
                  icon: Calendar,
                  label: "Posted on",
                  value: postedDate,
                  color: "bg-amber-50 text-amber-600",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {item.label}
                      </p>
                      <p className="text-sm font-bold text-slate-900 capitalize">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {recruiterName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Posted by</p>
                <p className="text-sm font-bold text-slate-900">
                  {recruiterName}
                </p>
              </div>
            </div>
          </div>

          {/* Safety Tip Card */}
          <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50/70 border border-blue-200/70 p-6">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  Safe job hunting
                </h4>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  JobPortal is 100% free for candidates. Never pay a fee or
                  share sensitive banking details during an application.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
