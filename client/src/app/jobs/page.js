"use client";
import { useState, useEffect } from "react";
import { apiRequest } from "../../lib/api";
import JobCard from "../../components/JobCard";

const types = [
  { value: "", label: "All types" },
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "internship", label: "Internship" },
  { value: "remote", label: "Remote" },
];

export default function JobsPage() {
  const [filters, setFilters] = useState({ search: "", location: "", type: "" });
  const [applied, setApplied] = useState(null);   // the filters used for the last search
  const [page, setPage] = useState(1);
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // when the page opens, read ?search=...&location=... sent by the home page
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const initial = {
      search: p.get("search") || "",
      location: p.get("location") || "",
      type: p.get("type") || "",
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilters(initial);
    setApplied(initial);
  }, []);

  // ask the backend for jobs whenever the filters or the page change
  useEffect(() => {
    if (!applied) return;

    const query =
      "?search=" + encodeURIComponent(applied.search) +
      "&location=" + encodeURIComponent(applied.location) +
      "&type=" + applied.type +
      "&page=" + page +
      "&limit=8";

    apiRequest("/api/jobs" + query)
      .then((result) => {
        if (result.data) {
          setJobs(result.data);
          setTotal(result.total);
          setTotalPages(result.totalPages);
          setError("");
        } else {
          setError(result.message);
        }
      })
      .catch(() => setError("Cannot connect to the server"))
      .finally(() => setLoading(false));
  }, [applied, page]);

  function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setPage(1);
    setApplied({ ...filters });
  }

  function pickType(value) {
    const next = { ...filters, type: value };
    setFilters(next);
    setLoading(true);
    setPage(1);
    setApplied(next);
  }

  function clearAll() {
    const empty = { search: "", location: "", type: "" };
    setFilters(empty);
    setLoading(true);
    setPage(1);
    setApplied(empty);
  }

  function goToPage(n) {
    setLoading(true);
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      {/* top strip with the search */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <h1 className="text-3xl">Find your dream job</h1>
          <form onSubmit={handleSearch} className="mt-5 bg-white rounded-2xl p-3 flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="🔍 Job title or keyword"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-slate-800 outline-none"
            />
            <input
              type="text"
              placeholder="📍 Location"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-slate-800 outline-none"
            />
            <button type="submit" className="px-8 py-3 rounded-xl bg-blue-600 font-semibold hover:bg-blue-700">
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-4 gap-8">
        {/* sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between">
              <h3>Job type</h3>
              <button onClick={clearAll} className="text-sm text-blue-600 hover:underline">
                Clear all
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {types.map((t) => (
                <label key={t.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    checked={filters.type === t.value}
                    onChange={() => pickType(t.value)}
                    className="accent-blue-600"
                  />
                  <span className="text-slate-700">{t.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* results */}
        <section className="lg:col-span-3">
          <p className="text-slate-500 mb-5">
            {loading ? "Loading jobs..." : "Showing " + total + " jobs"}
          </p>

          {error && <p className="mb-5 p-3 rounded-lg bg-red-50 text-red-700">{error}</p>}

          {!loading && jobs.length === 0 && !error && (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-4xl">🔎</p>
              <p className="mt-3 font-semibold">No jobs found</p>
              <p className="text-slate-500 text-sm">Try a different keyword or clear the filters.</p>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                disabled={page <= 1}
                onClick={() => goToPage(page - 1)}
                className="px-5 py-2 rounded-full bg-blue-600 text-white disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>
              <span className="text-slate-600">Page {page} of {totalPages}</span>
              <button
                disabled={page >= totalPages}
                onClick={() => goToPage(page + 1)}
                className="px-5 py-2 rounded-full bg-blue-600 text-white disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
