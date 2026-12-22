import Link from "next/link";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// runs on the server: the latest jobs are fetched before the page is sent to the browser
async function getJobs() {
  try {
    const res = await fetch(API_URL + "/api/jobs?limit=6", { cache: "no-store" });
    const result = await res.json();
    return { jobs: result.data || [], total: result.total || 0 };
  } catch {
    return { jobs: [], total: 0 };
  }
}

const popular = ["Developer", "Designer", "Marketing", "Data", "Support"];

const categories = [
  { icon: "💻", name: "Software Development", search: "developer" },
  { icon: "🎨", name: "Design & Creative", search: "designer" },
  { icon: "📊", name: "Data & Analytics", search: "data" },
  { icon: "📣", name: "Marketing", search: "marketing" },
  { icon: "🛠️", name: "DevOps & Cloud", search: "devops" },
  { icon: "✍️", name: "Content & Writing", search: "writer" },
  { icon: "🎧", name: "Customer Support", search: "support" },
  { icon: "��", name: "Sales", search: "sales" },
];

const steps = [
  { icon: "👤", title: "Create account", text: "Sign up as a candidate or a recruiter in less than a minute." },
  { icon: "📄", title: "Upload resume", text: "Attach your PDF resume and a short cover letter." },
  { icon: "🔍", title: "Search jobs", text: "Filter by title, location and job type to find your match." },
  { icon: "🎯", title: "Get hired", text: "Track your application status from pending to shortlisted." },
];

const reviews = [
  { name: "Ayesha Khan", role: "Frontend Developer", text: "I found my job in two weeks. Tracking the status of each application was really easy." },
  { name: "Ali Raza", role: "HR Manager", text: "Posting a job and shortlisting candidates takes minutes. The dashboard is simple and clear." },
  { name: "Sara Ahmed", role: "UI/UX Designer", text: "The search filters are great. I could find remote design jobs without scrolling through everything." },
];

export default async function Home() {
  const { jobs, total } = await getJobs();

  return (
    <div>
      {/* ---------- hero ---------- */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-sm">
              🔥 {total}+ live jobs right now
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold leading-tight">
              Find Your <span className="text-blue-400">Dream Job</span> With Your Interest And Skills
            </h1>
            <p className="mt-5 text-slate-300 max-w-xl">
              Discover thousands of opportunities from top companies around the
              world. Apply in minutes and track every application.
            </p>

            <div className="mt-8">
              <SearchBar />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-400">Popular:</span>
              {popular.map((p) => (
                <Link
                  key={p}
                  href={"/jobs?search=" + p}
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20"
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>

          {/* decorative sample cards */}
          <div className="hidden lg:block relative h-96">
            <div className="absolute top-0 right-0 w-80 bg-white text-slate-800 rounded-2xl shadow-2xl p-5 rotate-3">
              <p className="font-semibold">React Developer</p>
              <p className="text-sm text-slate-500">Tech Solutions · Lahore</p>
              <div className="mt-3 flex gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700">full-time</span>
                <span className="px-3 py-1 rounded-full bg-slate-100">💰 80,000</span>
              </div>
            </div>
            <div className="absolute top-32 left-0 w-80 bg-white text-slate-800 rounded-2xl shadow-2xl p-5 -rotate-3">
              <p className="font-semibold">UI/UX Designer</p>
              <p className="text-sm text-slate-500">Pixel Studio · Remote</p>
              <div className="mt-3 flex gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">remote</span>
                <span className="px-3 py-1 rounded-full bg-slate-100">💰 95,000</span>
              </div>
            </div>
            <div className="absolute bottom-0 right-6 w-72 bg-blue-600 text-white rounded-2xl shadow-2xl p-5">
              <p className="font-semibold">✅ Application shortlisted</p>
              <p className="text-sm text-blue-100">Node.js Developer · DataWorks</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- categories ---------- */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl text-center">Explore By Category</h2>
        <p className="text-center text-slate-500 mt-2">Pick a field and see the latest openings</p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={"/jobs?search=" + c.search}
              className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:shadow-lg hover:border-blue-300 transition"
            >
              <div className="text-4xl">{c.icon}</div>
              <p className="mt-3 font-semibold text-slate-800">{c.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl text-center">Easy Steps To Get Your Dream Job</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-xl bg-slate-50 p-6">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-2xl">
                  {s.icon}
                </div>
                <p className="mt-4 text-sm text-blue-600 font-semibold">Step {i + 1}</p>
                <h3 className="mt-1">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- featured jobs (fetched on the server) ---------- */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl">Latest Job Offers</h2>
            <p className="text-slate-500 mt-2">Freshly posted, apply before they close</p>
          </div>
          <Link href="/jobs" className="text-blue-600 font-semibold hover:underline">
            View all →
          </Link>
        </div>

        {jobs.length === 0 ? (
          <p className="mt-8 text-slate-500">No jobs to show right now.</p>
        ) : (
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* ---------- stats ---------- */}
      <section className="bg-slate-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div><p className="text-4xl font-extrabold text-blue-400">{total}+</p><p className="mt-1 text-slate-300">Live jobs</p></div>
          <div><p className="text-4xl font-extrabold text-blue-400">3</p><p className="mt-1 text-slate-300">User roles</p></div>
          <div><p className="text-4xl font-extrabold text-blue-400">100%</p><p className="mt-1 text-slate-300">Free for candidates</p></div>
          <div><p className="text-4xl font-extrabold text-blue-400">24/7</p><p className="mt-1 text-slate-300">Apply anytime</p></div>
        </div>
      </section>

      {/* ---------- testimonials ---------- */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl text-center">What People Say About Us</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white border border-slate-200 rounded-xl p-6">
              <p className="text-yellow-500">★★★★★</p>
              <p className="mt-3 text-slate-600">“{r.text}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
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
      <section className="max-w-7xl mx-auto px-4">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl">Hiring? Post your job today</h2>
            <p className="mt-2 text-blue-100">Reach thousands of candidates and manage applicants in one place.</p>
          </div>
          <Link href="/register" className="px-8 py-3 rounded-full bg-white text-blue-700 font-semibold hover:bg-blue-50">
            Get started
          </Link>
        </div>
      </section>
    </div>
  );
}
