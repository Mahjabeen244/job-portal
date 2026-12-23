"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Briefcase,
  Sparkles,
  Loader2,
} from "lucide-react";
import JobCard from "../../components/JobCard";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const CATEGORIES = [
  { label: "Software Development", key: "developer" },
  { label: "Design & Creative", key: "designer" },
  { label: "Data & Analytics", key: "data" },
  { label: "Marketing", key: "marketing" },
  { label: "DevOps & Cloud", key: "devops" },
  { label: "Content & Writing", key: "writer" },
  { label: "Customer Support", key: "support" },
  { label: "Sales", key: "sales" },
];

const JOB_TYPES = [
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "internship", label: "Internship" },
  { value: "remote", label: "Remote" },
];

const DATE_OPTIONS = [
  { value: "all", label: "All time" },
  { value: "24h", label: "Last 24 hours" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
];

const POPULAR_TAGS = [
  "developer",
  "design",
  "ui/ux",
  "marketing",
  "data",
  "remote",
  "react",
  "support",
];

function parseSalary(sal) {
  if (!sal) return 0;
  if (typeof sal === "number") return sal;
  const num = parseInt(String(sal).replace(/[^0-9]/g, ""), 10);
  return isNaN(num) ? 0 : num;
}

function JobsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filter states
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState(
    searchParams.get("type") ? [searchParams.get("type").toLowerCase()] : []
  );
  const [datePosted, setDatePosted] = useState("all");
  const [maxSalary, setMaxSalary] = useState(200000);
  const [salaryFilterActive, setSalaryFilterActive] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [now] = useState(() => Date.now());

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/jobs?limit=200`, {
          cache: "no-store",
        });
        const data = await res.json();
        setAllJobs(data.data || []);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
        setAllJobs([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Toggle helpers
  const toggleCategory = (key) => {
    setSelectedCategories((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleType = (val) => {
    setSelectedTypes((prev) =>
      prev.includes(val) ? prev.filter((t) => t !== val) : [...prev, val]
    );
  };

  const clearAll = () => {
    setSearch("");
    setLocation("");
    setSelectedCategories([]);
    setSelectedTypes([]);
    setDatePosted("all");
    setMaxSalary(200000);
    setSalaryFilterActive(false);
    setSortBy("newest");
    router.replace("/jobs", { scroll: false });
  };

  // Compute counts for sidebar badges
  const categoryCounts = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach((c) => {
      counts[c.key] = allJobs.filter((j) =>
        `${j.title} ${j.description || ""} ${j.category || ""}`
          .toLowerCase()
          .includes(c.key)
      ).length;
    });
    return counts;
  }, [allJobs]);

  const typeCounts = useMemo(() => {
    const counts = {};
    JOB_TYPES.forEach((t) => {
      counts[t.value] = allJobs.filter(
        (j) => (j.jobType || j.type || "").toLowerCase() === t.value
      ).length;
    });
    return counts;
  }, [allJobs]);

  // Unique locations for dropdown suggestions
  const locationsList = useMemo(() => {
    const set = new Set();
    allJobs.forEach((j) => {
      if (j.location) set.add(j.location.trim());
    });
    return Array.from(set).slice(0, 12);
  }, [allJobs]);

  // Apply all filters
  const filteredJobs = useMemo(() => {
    let result = allJobs.filter((job) => {
      const text = `${job.title || ""} ${job.company || ""} ${
        job.description || ""
      }`.toLowerCase();

      if (search.trim() && !text.includes(search.trim().toLowerCase())) {
        return false;
      }

      if (
        location.trim() &&
        !(job.location || "")
          .toLowerCase()
          .includes(location.trim().toLowerCase())
      ) {
        return false;
      }

      if (
        selectedCategories.length > 0 &&
        !selectedCategories.some((key) =>
          `${text} ${job.category || ""}`.toLowerCase().includes(key)
        )
      ) {
        return false;
      }

      if (selectedTypes.length > 0) {
        const jt = (job.jobType || job.type || "").toLowerCase();
        if (!selectedTypes.includes(jt)) return false;
      }

      if (datePosted !== "all" && job.createdAt) {
        const ageMs = now - new Date(job.createdAt).getTime();
        const dayMs = 24 * 60 * 60 * 1000;
        if (datePosted === "24h" && ageMs > dayMs) return false;
        if (datePosted === "7d" && ageMs > 7 * dayMs) return false;
        if (datePosted === "30d" && ageMs > 30 * dayMs) return false;
      }

      if (salaryFilterActive) {
        const sal = parseSalary(job.salary);
        if (sal > 0 && sal > maxSalary) return false;
      }

      return true;
    });

    if (sortBy === "salary-high") {
      result = [...result].sort(
        (a, b) => parseSalary(b.salary) - parseSalary(a.salary)
      );
    } else {
      result = [...result].sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    return result;
  }, [
    allJobs,
    search,
    location,
    selectedCategories,
    selectedTypes,
    datePosted,
    maxSalary,
    salaryFilterActive,
    sortBy,
    now,
  ]);

  const activeFilterCount =
    (search ? 1 : 0) +
    (location ? 1 : 0) +
    selectedCategories.length +
    selectedTypes.length +
    (datePosted !== "all" ? 1 : 0) +
    (salaryFilterActive ? 1 : 0);

  const visibleCategories = showAllCategories
    ? CATEGORIES
    : CATEGORIES.slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50/70">
      {/* ---------- Slim Editorial Header Band ---------- */}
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

        <div className="relative max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles size={13} />
              {loading ? "Loading openings..." : `${allJobs.length} live openings`}
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Explore{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                your next role
              </span>
            </h1>
            <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
              Use the filters to narrow down by category, job type, location, or salary and apply in minutes.
            </p>
          </div>

          <button
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-white hover:bg-white/20 transition cursor-pointer"
          >
            <SlidersHorizontal size={16} />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>
        </div>
      </section>

      {/* ---------- Main Layout: Classic Sidebar + Jobs Grid ---------- */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT FILTER SIDEBAR */}
        <aside
          className={`lg:col-span-3 lg:sticky lg:top-24 bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm space-y-6 ${
            mobileFiltersOpen ? "block" : "hidden lg:block"
          }`}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-900 flex items-center gap-2">
              <SlidersHorizontal size={17} className="text-blue-600" />
              Filters
            </h2>
            {activeFilterCount > 0 && (
              <button
                onClick={clearAll}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={12} />
                Clear all
              </button>
            )}
          </div>

          {/* Search by Job Title */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-2">
              Search by Job Title
            </label>
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Job title or company"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-2">
              Location
            </label>
            <div className="relative">
              <MapPin
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                list="job-locations"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or remote"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition"
              />
              <datalist id="job-locations">
                {locationsList.map((loc) => (
                  <option key={loc} value={loc} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Category */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">Category</h3>
            <div className="space-y-2.5">
              {visibleCategories.map((c) => {
                const checked = selectedCategories.includes(c.key);
                return (
                  <label
                    key={c.key}
                    className="flex items-center justify-between gap-2 text-sm text-slate-600 hover:text-slate-900 cursor-pointer group"
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCategory(c.key)}
                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 accent-blue-600 cursor-pointer"
                      />
                      <span className={checked ? "font-semibold text-slate-900" : ""}>
                        {c.label}
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      {categoryCounts[c.key] || 0}
                    </span>
                  </label>
                );
              })}
            </div>

            <button
              onClick={() => setShowAllCategories((v) => !v)}
              className="mt-4 w-full py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold hover:shadow-md hover:shadow-blue-500/25 transition inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              {showAllCategories ? (
                <>
                  Show Less <ChevronUp size={14} />
                </>
              ) : (
                <>
                  Show More <ChevronDown size={14} />
                </>
              )}
            </button>
          </div>

          {/* Job Type */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Job Type</h3>
            <div className="space-y-2.5">
              {JOB_TYPES.map((t) => {
                const checked = selectedTypes.includes(t.value);
                return (
                  <label
                    key={t.value}
                    className="flex items-center justify-between gap-2 text-sm text-slate-600 hover:text-slate-900 cursor-pointer group"
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleType(t.value)}
                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 accent-blue-600 cursor-pointer"
                      />
                      <span className={checked ? "font-semibold text-slate-900" : ""}>
                        {t.label}
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      {typeCounts[t.value] || 0}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Date Posted */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Date Posted
            </h3>
            <div className="space-y-2.5">
              {DATE_OPTIONS.map((d) => (
                <label
                  key={d.value}
                  className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="datePosted"
                    checked={datePosted === d.value}
                    onChange={() => setDatePosted(d.value)}
                    className="w-4 h-4 text-blue-600 accent-blue-600 cursor-pointer"
                  />
                  <span
                    className={
                      datePosted === d.value ? "font-semibold text-slate-900" : ""
                    }
                  >
                    {d.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Salary Slider */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Salary</h3>
            <input
              type="range"
              min={10000}
              max={200000}
              step={5000}
              value={maxSalary}
              onChange={(e) => setMaxSalary(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                Up to ${(maxSalary / 1000).toFixed(0)}k
              </span>
              <button
                onClick={() => setSalaryFilterActive(true)}
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-blue-600 transition cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>

          {/* Tags */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {POPULAR_TAGS.map((tag) => {
                const active = search.toLowerCase() === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => setSearch(active ? "" : tag)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RIGHT RESULTS AREA */}
        <div className="lg:col-span-9">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {loading
                  ? "Fetching jobs..."
                  : `Showing ${filteredJobs.length} of ${allJobs.length} jobs`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 cursor-pointer"
              >
                <option value="newest">Newest first</option>
                <option value="salary-high">Highest salary</option>
              </select>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-400 cursor-pointer"
                >
                  “{search}” <X size={12} />
                </button>
              )}
              {location && (
                <button
                  onClick={() => setLocation("")}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-400 cursor-pointer"
                >
                  {location} <X size={12} />
                </button>
              )}
              {selectedTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => toggleType(t)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-medium text-blue-700 capitalize cursor-pointer"
                >
                  {t} <X size={12} />
                </button>
              ))}
              {selectedCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => toggleCategory(c)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-medium text-indigo-700 capitalize cursor-pointer"
                >
                  {c} <X size={12} />
                </button>
              ))}
              {salaryFilterActive && (
                <button
                  onClick={() => setSalaryFilterActive(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700 cursor-pointer"
                >
                  ≤ ${(maxSalary / 1000).toFixed(0)}k <X size={12} />
                </button>
              )}
            </div>
          )}

          {/* Grid */}
          {loading ? (
            <div className="bg-white rounded-3xl border border-slate-200 py-20 text-center text-slate-500">
              <Loader2 size={28} className="animate-spin mx-auto text-blue-600" />
              <p className="mt-3 text-sm font-medium">Loading live jobs...</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 py-20 px-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                <Briefcase size={26} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                No matching jobs found
              </h3>
              <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
                Try clearing a filter or searching with a broader keyword.
              </p>
              <button
                onClick={clearAll}
                className="mt-5 px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-slate-500">
          Loading jobs...
        </div>
      }
    >
      <JobsContent />
    </Suspense>
  );
}
