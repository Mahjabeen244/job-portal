import Link from "next/link";
import {
  UserPlus,
  FileText,
  Search,
  Target,
  Sparkles,
  Check,
  Star,
  ArrowRight,
  MapPin,
  Users,
  Zap,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";
import CategoriesSection from "../components/CategoriesSection";
import StatsSection from "../components/StatsSection";
import TestimonialsSection from "../components/TestimonialsSection";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// runs on the server: the latest jobs are fetched before the page is sent
async function getJobs() {
  try {
    const res = await fetch(API_URL + "/api/jobs?limit=6", {
      cache: "no-store",
    });
    const result = await res.json();
    return { jobs: result.data || [], total: result.total || 0 };
  } catch (error) {
    console.error("Home page could not load jobs:", error.message);
    return { jobs: [], total: 0 };
  }
}

const popular = ["Developer", "Designer", "Marketing", "Data", "Support"];

const reviews = [
  {
    name: "Ayesha Khan",
    role: "Frontend Developer",
    text: "I found my job in two weeks. Tracking the status of each application was really easy.",
  },
  {
    name: "Ali Raza",
    role: "HR Manager",
    text: "Posting a job and shortlisting candidates takes minutes. The dashboard is simple and clear.",
  },
  {
    name: "Sara Ahmed",
    role: "UI/UX Designer",
    text: "The search filters are great. I found remote design jobs without scrolling through everything.",
  },
];

export default async function Home() {
  const { jobs, total } = await getJobs();

  return (
    <div>
      {/* ---------- hero ---------- */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute top-20 right-0 w-[28rem] h-[28rem] rounded-full bg-indigo-500/30 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-sm">
              <Sparkles size={16} className="text-blue-400" />
              {total > 0
                ? total + " live jobs right now"
                : "New jobs added daily"}
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1]">
              Find the job that fits{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                your skills
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 max-w-xl">
              Search openings from companies around the world, apply with your
              resume in minutes, and follow every application until you are
              hired.
            </p>

            <div className="mt-9">
              <SearchBar />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-500">Popular:</span>
              {popular.map((p) => (
                <Link
                  key={p}
                  href={"/jobs?search=" + p}
                  className="px-4 py-1.5 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 transition"
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>

          {/* mock job board */}
          <div className="relative hidden lg:block">
            <div className="rounded-3xl bg-gradient-to-br from-white via-slate-50 to-blue-50/90 text-slate-800 border border-white/80 shadow-[0_25px_70px_-20px_rgba(15,23,42,0.55)] p-6 pb-16 rotate-[1.5deg] hover:rotate-0 hover:shadow-[0_30px_80px_-20px_rgba(37,99,235,0.35)] transition-all duration-500">
              <div className="flex items-center justify-between">
                <p className="font-bold">Recommended for you</p>
                <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">
                  12 new
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    t: "Senior React Developer",
                    c: "Tech Solutions",
                    l: "Remote",
                    g: "from-blue-500 to-indigo-600",
                  },
                  {
                    t: "Product Designer",
                    c: "Pixel Studio",
                    l: "Lahore",
                    g: "from-pink-500 to-rose-600",
                  },
                  {
                    t: "Data Analyst",
                    c: "DataWorks",
                    l: "Islamabad",
                    g: "from-emerald-500 to-teal-600",
                  },
                ].map((j) => (
                  <div
                    key={j.t}
                    className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:bg-slate-50"
                  >
                    <div
                      className={
                        "w-11 h-11 rounded-lg bg-gradient-to-br text-white font-bold flex items-center justify-center " +
                        j.g
                      }
                    >
                      {j.c.charAt(0)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{j.t}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin size={12} /> {j.c} · {j.l}
                      </p>
                    </div>

                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-colors">
                      Apply
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* crisp white shortlisted toast */}
            <div className="absolute -bottom-5 -left-10 bg-emerald-950/90 text-white backdrop-blur-md border border-emerald-400/35 shadow-[0_20px_50px_-12px_rgba(16,185,129,0.35)] rounded-2xl px-5 py-3 flex items-center gap-3 -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300">
              <span className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/30">
                <Check size={20} />
              </span>

              <div>
                <p className="text-sm font-bold text-emerald-300">
                  Application shortlisted
                </p>
                <p className="text-xs text-emerald-100/80">
                  Node.js Developer · DataWorks
                </p>
              </div>
            </div>

            {/* unique stat badge (no duplicate number) */}
            <div className="absolute -top-5 -right-5 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl shadow-xl shadow-blue-950/40 p-4 rotate-3 hover:rotate-0 transition-transform duration-300">
              <p className="text-2xl font-extrabold">5+</p>
              <p className="text-xs text-blue-100">Hiring companies</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- trusted by ---------- */}
      <section className="bg-slate-50 border-y border-slate-200/80 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Companies hiring on JobPortal
          </p>

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-items-center">
            {[
              {
                name: "TechSolutions",
                init: "T",
                style: "font-extrabold tracking-tight",
                hover: "group-hover:text-blue-600",
                badge:
                  "bg-slate-200 text-slate-600 group-hover:bg-blue-600 group-hover:text-white",
              },
              {
                name: "CodeCraft",
                init: "C",
                style: "font-bold tracking-normal",
                hover: "group-hover:text-violet-600",
                badge:
                  "bg-slate-200 text-slate-600 group-hover:bg-violet-600 group-hover:text-white",
              },
              {
                name: "DataWorks",
                init: "D",
                style: "font-extrabold tracking-wide",
                hover: "group-hover:text-emerald-600",
                badge:
                  "bg-slate-200 text-slate-600 group-hover:bg-emerald-600 group-hover:text-white",
              },
              {
                name: "CloudNine",
                init: "9",
                style: "font-semibold tracking-tight",
                hover: "group-hover:text-sky-600",
                badge:
                  "bg-slate-200 text-slate-600 group-hover:bg-sky-600 group-hover:text-white",
              },
              {
                name: "Pixel Studio",
                init: "P",
                style: "font-bold tracking-tight",
                hover: "group-hover:text-rose-600",
                badge:
                  "bg-slate-200 text-slate-600 group-hover:bg-rose-600 group-hover:text-white",
              },
            ].map((c) => (
              <div
                key={c.name}
                className="group flex items-center gap-2.5 cursor-default select-none opacity-80 hover:opacity-100 transition-all duration-200"
              >
                <span
                  className={
                    "w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center transition-colors duration-200 " +
                    c.badge
                  }
                >
                  {c.init}
                </span>

                <span
                  className={
                    "text-base sm:text-lg text-slate-700 transition-colors duration-200 " +
                    c.style +
                    " " +
                    c.hover
                  }
                >
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- categories ---------- */}
      <CategoriesSection />

      {/* ---------- how it works ---------- */}
      <section className="relative bg-white py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-700 text-xs font-semibold uppercase tracking-wider">
              How it works
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Easy steps to get your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                dream job
              </span>
            </h2>

            <p className="mt-3 text-slate-500 text-base">
              Go from creating your profile to getting shortlisted in four
              simple steps.
            </p>
          </div>

          <div className="relative mt-16">
            <div className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-px border-t-2 border-dashed border-slate-200 pointer-events-none" />

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  icon: UserPlus,
                  title: "Create account",
                  desc: "Sign up as a candidate or a recruiter in less than a minute.",
                },
                {
                  step: "02",
                  icon: FileText,
                  title: "Upload resume",
                  desc: "Attach your PDF resume and a short cover letter to stand out.",
                },
                {
                  step: "03",
                  icon: Search,
                  title: "Search jobs",
                  desc: "Filter by title, location, and job type to find your best match.",
                },
                {
                  step: "04",
                  icon: Target,
                  title: "Get hired",
                  desc: "Track your application status in real time from pending to shortlisted.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group relative bg-slate-50/70 rounded-2xl p-7 border border-slate-200/80 hover:bg-white hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all duration-300 text-center flex flex-col items-center"
                  >
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold tracking-wider text-slate-500 group-hover:border-blue-200 group-hover:text-blue-600 transition-colors">
                      STEP {item.step}
                    </span>

                    <div className="mt-5 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-xl shadow-indigo-500/30 group-hover:shadow-2xl group-hover:shadow-indigo-500/45 group-hover:scale-110 transition-all duration-300">
                      <Icon size={32} strokeWidth={1.75} />
                    </div>

                    <h3 className="mt-6 text-base font-bold text-slate-900 tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- latest jobs ---------- */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Fresh openings
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Latest job offers
            </h2>
          </div>

          <Link
            href="/jobs"
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 font-medium hover:bg-slate-900 hover:text-white hover:border-slate-900 transition"
          >
            View all jobs <ArrowRight size={16} />
          </Link>
        </div>

        {jobs.length === 0 ? (
          <p className="mt-10 p-8 rounded-2xl bg-white border border-slate-200 text-slate-500 text-center">
            No jobs to show right now. Check that the backend is running.
          </p>
        ) : (
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* ---------- stats ---------- */}
      <StatsSection total={total} />

      {/* ---------- testimonials ---------- */}
      <TestimonialsSection />

      {/* ---------- call to action ---------- */}
      <section className="max-w-7xl mx-auto px-4 pt-20 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 border border-white/10 text-white p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-slate-900/20">
          <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-blue-500/30 blur-3xl pointer-events-none" />
          <div className="relative text-center md:text-left">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-xs font-semibold uppercase tracking-wider">
              For recruiters
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Hiring? Post your job today
            </h2>
            <p className="mt-2.5 text-slate-300 max-w-lg">
              Reach qualified candidates and manage every applicant effortlessly in one dashboard.
            </p>
          </div>
          <Link
            href="/register"
            className="relative shrink-0 px-8 py-3.5 rounded-full bg-white text-slate-900 font-bold hover:bg-blue-50 hover:shadow-lg transition"
          >
            Get started free
          </Link>
        </div>
      </section>
    </div>
  );
}
