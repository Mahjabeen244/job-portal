import Link from "next/link";
import {
  Code,
  Palette,
  Database,
  Megaphone,
  Cloud,
  PenLine,
  Headphones,
  TrendingUp,
  UserPlus,
  FileText,
  Search,
  Target,
  Sparkles,
  Check,
  Star,
  ArrowRight,
  Building2,
  MapPin,
  Users,
  Zap,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";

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

const categories = [
  {
    icon: Code,
    name: "Software Development",
    search: "developer",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Palette,
    name: "Design & Creative",
    search: "designer",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: Database,
    name: "Data & Analytics",
    search: "data",
    color: "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30",
  },
  {
    icon: Megaphone,
    name: "Marketing",
    search: "marketing",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Cloud,
    name: "DevOps & Cloud",
    search: "devops",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    icon: PenLine,
    name: "Content & Writing",
    search: "writer",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Headphones,
    name: "Customer Support",
    search: "support",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: TrendingUp,
    name: "Sales",
    search: "sales",
    color: "bg-rose-100 text-rose-600",
  },
];

const steps = [
  {
    icon: UserPlus,
    title: "Create account",
    text: "Sign up as a candidate or a recruiter in less than a minute.",
  },
  {
    icon: FileText,
    title: "Upload resume",
    text: "Attach your PDF resume and a short cover letter.",
  },
  {
    icon: Search,
    title: "Search jobs",
    text: "Filter by title, location and job type to find your match.",
  },
  {
    icon: Target,
    title: "Get hired",
    text: "Track your status from pending to shortlisted.",
  },
];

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
              <span className="text-slate-400">Popular:</span>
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
            <div className="rounded-3xl bg-white text-slate-800 shadow-2xl shadow-blue-950/50 p-6 pb-16 rotate-1">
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
                    <span className="text-xs px-3 py-1 rounded-full bg-slate-900 text-white">
                      Apply
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-5 -left-10 bg-slate-900/95 backdrop-blur-md text-white rounded-2xl border border-white/15 shadow-2xl shadow-black/40 px-4 py-3 flex items-center gap-3 -rotate-2">
              <span className="w-10 h-10 rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 flex items-center justify-center">
                <Check size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold">Application shortlisted</p>
                <p className="text-xs text-slate-500">
                  Node.js Developer · DataWorks
                </p>
              </div>
            </div>

            <div className="absolute -top-5 -right-4 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl shadow-xl p-4 -rotate-3">
              <p className="text-2xl font-extrabold">
                {total > 0 ? total + "+" : "50+"}
              </p>
              <p className="text-xs text-blue-100">Open positions</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- trusted by ---------- */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-slate-400 font-bold text-lg">
          <span className="text-sm font-medium text-slate-500">
            Companies hiring on JobPortal
          </span>
          {[
            "Tech Solutions",
            "CodeCraft",
            "DataWorks",
            "CloudNine",
            "Pixel Studio",
          ].map((n) => (
            <span key={n} className="flex items-center gap-2">
              <Building2 size={18} /> {n}
            </span>
          ))}
        </div>
      </section>

      {/* ---------- categories ---------- */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Categories
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Explore by category</h2>
          <p className="mt-3 text-slate-500">
            Pick a field and see the latest openings
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.name}
                href={"/jobs?search=" + c.search}
                className="group bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-100 hover:-translate-y-1 hover:border-blue-200 transition-all duration-300"
              >
                <div
                  className={
                    "w-14 h-14 rounded-xl flex items-center justify-center " +
                    c.color
                  }
                >
                  <Icon size={26} />
                </div>
                <p className="mt-5 font-semibold text-slate-900">{c.name}</p>
                <p className="mt-1 text-sm text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Browse jobs <ArrowRight size={14} />
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              How it works
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl">
              Easy steps to get your dream job
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="relative text-center">
                  <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30">
                    <Icon size={32} />
                  </div>
                  <span className="absolute top-0 left-1/2 ml-5 -mt-2 w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <h3 className="mt-6">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{s.text}</p>
                </div>
              );
            })}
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
            <h2 className="mt-2 text-3xl sm:text-4xl">Latest job offers</h2>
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
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-blue-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { icon: Zap, n: (total || 50) + "+", l: "Live jobs" },
            { icon: Users, n: "3", l: "User roles" },
            { icon: Check, n: "100%", l: "Free for candidates" },
            { icon: Star, n: "24/7", l: "Apply anytime" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.l}>
                <Icon size={28} className="mx-auto text-blue-400" />
                <p className="mt-3 text-4xl font-extrabold">{s.n}</p>
                <p className="mt-1 text-slate-300">{s.l}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- testimonials ---------- */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl">
            What people say about us
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-white border border-slate-200 rounded-2xl p-7 hover:shadow-xl hover:shadow-blue-100 transition"
            >
              <div className="flex gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="mt-4 text-slate-600 leading-7">“{r.text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{r.name}</p>
                  <p className="text-xs text-slate-500">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- call to action ---------- */}
      <section className="max-w-7xl mx-auto px-4 pb-4">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-blue-600/40 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl">
              Hiring? Post your job today
            </h2>
            <p className="mt-3 text-slate-300">
              Reach candidates and manage every applicant in one place.
            </p>
          </div>
          <Link
            href="/register"
            className="relative px-8 py-3.5 rounded-full bg-white text-slate-900 font-semibold hover:bg-blue-50 transition"
          >
            Get started free
          </Link>
        </div>
      </section>
    </div>
  );
}
