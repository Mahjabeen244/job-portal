"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { MapPin, Banknote, Briefcase, Calendar, ArrowLeft, Upload, FileText, X, Check, AlertCircle } from "lucide-react";
import { apiRequest, apiUpload } from "../../../lib/api";

// turns &amp; &nbsp; etc. into normal characters
function decode(text) {
  return (text || "")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export default function JobDetailsPage() {
  const params = useParams();
  const [job, setJob] = useState(null);
  const [user, setUser] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(JSON.parse(saved));
    }

    apiRequest("/api/jobs/" + params.id)
      .then((result) => {
        if (result.data) setJob(result.data);
        else setError(result.message);
      })
      .catch(() => setError("Cannot connect to the server"));
  }, [params.id]);

  function handleApply(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSending(true);

    const formData = new FormData();
    formData.append("coverLetter", coverLetter);
    if (resume) formData.append("resume", resume);

    apiUpload("/api/jobs/" + params.id + "/apply", formData)
      .then((result) => {
        if (result.data) {
          setSuccess("Application sent! You can track it in My Applications.");
          setCoverLetter("");
          setResume(null);
        } else {
          setError(result.message);
        }
      })
      .catch(() => setError("Cannot connect to the server"))
      .finally(() => setSending(false));
  }

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        {error ? (
          <p className="p-4 rounded-xl bg-red-50 text-red-700">{error}</p>
        ) : (
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-2/3 bg-slate-200 rounded" />
            <div className="h-4 w-1/3 bg-slate-200 rounded" />
            <div className="h-64 bg-slate-200 rounded-2xl" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      {/* header */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-10">
          <Link href="/jobs" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
            <ArrowLeft size={16} /> Back to jobs
          </Link>
          <div className="mt-5 flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl font-bold">
              {job.company.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl">{job.title}</h1>
              <p className="text-slate-300 mt-1">{job.company}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-8">
        {/* left: description and form */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-7">
            <h2 className="text-xl">Job description</h2>
            <p className="mt-4 text-slate-600 leading-7 whitespace-pre-line">{decode(job.description)}</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-7">
            {!user && (
              <div className="text-center py-4">
                <p className="text-slate-600">Log in as a candidate to apply for this job.</p>
                <Link href="/login" className="mt-4 inline-block px-8 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700">
                  Log in to apply
                </Link>
              </div>
            )}

            {user && user.role !== "candidate" && (
              <p className="text-slate-600">Only candidates can apply for jobs.</p>
            )}

            {user && user.role === "candidate" && (
              <form onSubmit={handleApply}>
                <h2 className="text-xl">Apply for this job</h2>

                {error && (
                  <p className="mt-4 flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-sm">
                    <AlertCircle size={18} /> {error}
                  </p>
                )}
                {success && (
                  <p className="mt-4 flex items-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-sm">
                    <Check size={18} /> {success}
                  </p>
                )}

                <label className="block mt-5 text-sm font-medium text-slate-700">Cover letter</label>
                <textarea
                  rows="5"
                  placeholder="Tell the recruiter why you are a good fit..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                />

                <label className="block mt-5 text-sm font-medium text-slate-700">Resume (PDF, max 2 MB)</label>

                {!resume ? (
                  <label className="mt-2 flex flex-col items-center justify-center gap-2 px-4 py-8 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 hover:border-blue-500 hover:bg-blue-50 transition cursor-pointer">
                    <span className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Upload size={22} />
                    </span>
                    <span className="font-semibold text-slate-800">Click to upload your resume</span>
                    <span className="text-xs text-slate-500">PDF only, up to 2 MB</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(e) => setResume(e.target.files[0] || null)}
                    />
                  </label>
                ) : (
                  <div className="mt-2 flex items-center gap-3 px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50">
                    <FileText size={22} className="text-emerald-600 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-slate-800 truncate">{resume.name}</p>
                      <p className="text-xs text-slate-500">{(resume.size / 1024).toFixed(0)} KB</p>
                    </div>
                    <button type="button" onClick={() => setResume(null)} className="p-2 rounded-full hover:bg-white text-slate-500" aria-label="Remove file">
                      <X size={18} />
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-600/30 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 transition"
                >
                  {sending ? "Sending..." : "Apply now"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* right: summary */}
        <aside>
          <div className="bg-white rounded-2xl border border-slate-200 p-7 lg:sticky lg:top-24">
            <h3>Job summary</h3>
            <ul className="mt-5 space-y-5 text-sm">
              <li className="flex gap-3">
                <MapPin size={20} className="text-blue-600 shrink-0" />
                <div><p className="text-slate-500">Location</p><p className="font-medium">{job.location}</p></div>
              </li>
              <li className="flex gap-3">
                <Briefcase size={20} className="text-blue-600 shrink-0" />
                <div><p className="text-slate-500">Job type</p><p className="font-medium capitalize">{job.type}</p></div>
              </li>
              <li className="flex gap-3">
                <Banknote size={20} className="text-blue-600 shrink-0" />
                <div><p className="text-slate-500">Salary</p><p className="font-medium">{job.salary > 0 ? "$" + job.salary.toLocaleString() : "Not disclosed"}</p></div>
              </li>
              <li className="flex gap-3">
                <Calendar size={20} className="text-blue-600 shrink-0" />
                <div><p className="text-slate-500">Posted on</p><p className="font-medium">{new Date(job.createdAt).toLocaleDateString()}</p></div>
              </li>
            </ul>
            {job.postedBy && (
              <p className="mt-6 pt-5 border-t border-slate-100 text-sm text-slate-500">
                Posted by <span className="font-medium text-slate-800">{job.postedBy.name}</span>
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
