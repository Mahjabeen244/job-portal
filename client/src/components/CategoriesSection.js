import Link from "next/link";
import {
  Code, Palette, Database, Megaphone, Cloud, PenLine, Headphones, TrendingUp, ArrowUpRight,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  { icon: Code, name: "Software Development", text: "Frontend, backend and full stack roles", search: "developer", grad: "from-blue-500/20 to-indigo-600/20", iconBg: "bg-blue-500/15 text-blue-400 border-blue-400/20", glow: "hover:border-blue-400/50 hover:shadow-blue-500/20", badge: "text-blue-300 bg-blue-500/10 border-blue-400/20" },
  { icon: Palette, name: "Design & Creative", text: "UI/UX, product and graphic design", search: "designer", grad: "from-pink-500/20 to-rose-600/20", iconBg: "bg-pink-500/15 text-pink-400 border-pink-400/20", glow: "hover:border-pink-400/50 hover:shadow-pink-500/20", badge: "text-pink-300 bg-pink-500/10 border-pink-400/20" },
  { icon: Database, name: "Data & Analytics", text: "Analysts, scientists and BI roles", search: "data", grad: "from-emerald-500/20 to-teal-600/20", iconBg: "bg-emerald-500/15 text-emerald-400 border-emerald-400/20", glow: "hover:border-emerald-400/50 hover:shadow-emerald-500/20", badge: "text-emerald-300 bg-emerald-500/10 border-emerald-400/20" },
  { icon: Megaphone, name: "Marketing", text: "SEO, growth and social media", search: "marketing", grad: "from-orange-500/20 to-amber-600/20", iconBg: "bg-orange-500/15 text-orange-400 border-orange-400/20", glow: "hover:border-orange-400/50 hover:shadow-orange-500/20", badge: "text-orange-300 bg-orange-500/10 border-orange-400/20" },
  { icon: Cloud, name: "DevOps & Cloud", text: "Infrastructure, SRE and cloud", search: "devops", grad: "from-cyan-500/20 to-sky-600/20", iconBg: "bg-cyan-500/15 text-cyan-400 border-cyan-400/20", glow: "hover:border-cyan-400/50 hover:shadow-cyan-500/20", badge: "text-cyan-300 bg-cyan-500/10 border-cyan-400/20" },
  { icon: PenLine, name: "Content & Writing", text: "Writers, editors and copywriters", search: "writer", grad: "from-purple-500/20 to-fuchsia-600/20", iconBg: "bg-purple-500/15 text-purple-400 border-purple-400/20", glow: "hover:border-purple-400/50 hover:shadow-purple-500/20", badge: "text-purple-300 bg-purple-500/10 border-purple-400/20" },
  { icon: Headphones, name: "Customer Support", text: "Help desk and customer success", search: "support", grad: "from-amber-500/20 to-orange-600/20", iconBg: "bg-amber-500/15 text-amber-400 border-amber-400/20", glow: "hover:border-amber-400/50 hover:shadow-amber-500/20", badge: "text-amber-300 bg-amber-500/10 border-amber-400/20" },
  { icon: TrendingUp, name: "Sales", text: "Sales, accounts and business growth", search: "sales", grad: "from-rose-500/20 to-red-600/20", iconBg: "bg-rose-500/15 text-rose-400 border-rose-400/20", glow: "hover:border-rose-400/50 hover:shadow-rose-500/20", badge: "text-rose-300 bg-rose-500/10 border-rose-400/20" },
];

// asks the backend how many jobs each category has
async function getCount(search) {
  try {
    const res = await fetch(API_URL + "/api/jobs?limit=1&search=" + search, { cache: "no-store" });
    const result = await res.json();
    return result.total || 0;
  } catch {
    return 0;
  }
}

export default async function CategoriesSection() {
  const counts = await Promise.all(categories.map((c) => getCount(c.search)));

  return (
    <section className="relative bg-slate-950 text-white py-24 overflow-hidden">
      {/* subtle grid & ambient glows */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="absolute -top-32 left-1/4 w-[30rem] h-[30rem] rounded-full bg-blue-600/15 blur-3xl" />
      <div className="absolute -bottom-32 right-1/4 w-[28rem] h-[28rem] rounded-full bg-indigo-500/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-blue-300 text-xs font-semibold uppercase tracking-wider">
              Browse by field
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Explore jobs by{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                category
              </span>
            </h2>
            <p className="mt-3 text-slate-400 text-base sm:text-lg">
              Choose the field you love and see every open position, updated daily.
            </p>
          </div>
          <Link
            href="/jobs"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 text-sm font-semibold hover:bg-blue-50 transition shadow-lg shadow-white/10"
          >
            All categories <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Bento + Dark Glass + Horizontal Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((c, i) => {
            const Icon = c.icon;
            const isFeatured = i < 2;
            return (
              <Link
                key={c.name}
                href={"/jobs?search=" + c.search}
                className={
                  "group relative overflow-hidden rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 " +
                  c.glow +
                  (isFeatured ? " lg:col-span-2 lg:p-6" : "")
                }
              >
                {/* subtle colored glow fill on hover */}
                <div
                  className={
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 " +
                    c.grad
                  }
                />

                {/* Icon badge */}
                <div
                  className={
                    "relative shrink-0 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 " +
                    c.iconBg +
                    (isFeatured ? " w-14 h-14" : " w-12 h-12")
                  }
                >
                  <Icon size={isFeatured ? 26 : 22} />
                </div>

                {/* Title, description & count */}
                <div className="relative flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className={"font-bold text-white truncate " + (isFeatured ? "text-lg" : "text-base")}>
                      {c.name}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400 group-hover:text-slate-200 transition truncate">
                    {c.text}
                  </p>
                  <span
                    className={
                      "mt-2.5 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border " +
                      c.badge
                    }
                  >
                    {counts[i]} open jobs
                  </span>
                </div>

                {/* Animated arrow */}
                <span className="relative shrink-0 w-9 h-9 rounded-full border border-white/10 bg-white/5 text-slate-400 group-hover:text-white group-hover:bg-white/10 group-hover:border-white/25 flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
