import Link from "next/link";
import {
  Code2,
  Palette,
  Database,
  Megaphone,
  Cloud,
  PenLine,
  Headphones,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  {
    icon: Code2,
    name: "Software Development",
    desc: "Frontend, backend & full stack",
    search: "developer",
    iconBg: "from-blue-600 to-indigo-600 shadow-blue-500/25",
    pill: "bg-blue-50 text-blue-700 border-blue-100",
    bar: "from-blue-600 to-indigo-500",
    hover: "hover:border-blue-300 hover:shadow-blue-100/80",
    textHover: "group-hover:text-blue-600",
  },
  {
    icon: Palette,
    name: "Design & Creative",
    desc: "UI/UX, product & brand design",
    search: "designer",
    iconBg: "from-rose-500 to-pink-600 shadow-rose-500/25",
    pill: "bg-rose-50 text-rose-700 border-rose-100",
    bar: "from-rose-500 to-pink-500",
    hover: "hover:border-rose-300 hover:shadow-rose-100/80",
    textHover: "group-hover:text-rose-600",
  },
  {
    icon: Database,
    name: "Data & Analytics",
    desc: "Analysts, scientists & BI",
    search: "data",
    iconBg: "from-emerald-500 to-teal-600 shadow-emerald-500/25",
    pill: "bg-emerald-50 text-emerald-700 border-emerald-100",
    bar: "from-emerald-500 to-teal-500",
    hover: "hover:border-emerald-300 hover:shadow-emerald-100/80",
    textHover: "group-hover:text-emerald-600",
  },
  {
    icon: Megaphone,
    name: "Marketing",
    desc: "SEO, growth & social media",
    search: "marketing",
    iconBg: "from-amber-500 to-orange-500 shadow-amber-500/25",
    pill: "bg-amber-50 text-amber-700 border-amber-100",
    bar: "from-amber-500 to-orange-500",
    hover: "hover:border-amber-300 hover:shadow-amber-100/80",
    textHover: "group-hover:text-amber-600",
  },
  {
    icon: Cloud,
    name: "DevOps & Cloud",
    desc: "Infrastructure, SRE & cloud",
    search: "devops",
    iconBg: "from-cyan-500 to-sky-600 shadow-cyan-500/25",
    pill: "bg-cyan-50 text-cyan-700 border-cyan-100",
    bar: "from-cyan-500 to-sky-500",
    hover: "hover:border-cyan-300 hover:shadow-cyan-100/80",
    textHover: "group-hover:text-cyan-600",
  },
  {
    icon: PenLine,
    name: "Content & Writing",
    desc: "Writers, editors & copywriters",
    search: "writer",
    iconBg: "from-violet-500 to-purple-600 shadow-violet-500/25",
    pill: "bg-violet-50 text-violet-700 border-violet-100",
    bar: "from-violet-500 to-purple-500",
    hover: "hover:border-violet-300 hover:shadow-violet-100/80",
    textHover: "group-hover:text-violet-600",
  },
  {
    icon: Headphones,
    name: "Customer Support",
    desc: "Help desk & customer success",
    search: "support",
    iconBg: "from-indigo-500 to-blue-600 shadow-indigo-500/25",
    pill: "bg-indigo-50 text-indigo-700 border-indigo-100",
    bar: "from-indigo-500 to-blue-500",
    hover: "hover:border-indigo-300 hover:shadow-indigo-100/80",
    textHover: "group-hover:text-indigo-600",
  },
  {
    icon: TrendingUp,
    name: "Sales",
    desc: "Accounts & business growth",
    search: "sales",
    iconBg: "from-teal-500 to-emerald-600 shadow-teal-500/25",
    pill: "bg-teal-50 text-teal-700 border-teal-100",
    bar: "from-teal-500 to-emerald-500",
    hover: "hover:border-teal-300 hover:shadow-teal-100/80",
    textHover: "group-hover:text-teal-600",
  },
];

async function getCount(search) {
  try {
    const res = await fetch(API_URL + "/api/jobs?limit=1&search=" + search, {
      cache: "no-store",
    });
    const result = await res.json();
    return result.total || 0;
  } catch {
    return 0;
  }
}

export default async function CategoriesSection() {
  const counts = await Promise.all(categories.map((c) => getCount(c.search)));

  return (
    <section className="relative bg-gradient-to-b from-slate-100 via-blue-50/70 to-slate-100 py-24 overflow-hidden border-y border-slate-200/80">
      {/* Crisp visible dotted grid */}
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Header with right-side CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-700 text-xs font-semibold uppercase tracking-wider">
              Browse by field
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Explore jobs by{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                category
              </span>
            </h2>
            <p className="mt-3 text-slate-600 text-base max-w-xl">
              Pick your specialization and browse live openings updated daily.
            </p>
          </div>

          <Link
            href="/jobs"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all"
          >
            All categories <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Classic Colorful 4x2 Card Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((c, i) => {
            const Icon = c.icon;
            const count = counts[i];
            return (
              <Link
                key={c.name}
                href={"/jobs?search=" + c.search}
                className={
                  "group relative bg-white rounded-2xl p-6 flex flex-col justify-between border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden " +
                  c.hover
                }
              >
                {/* Matching colored top bar on hover */}
                <div
                  className={
                    "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 " +
                    c.bar
                  }
                />

                <div>
                  <div className="flex items-start justify-between">
                    <div
                      className={
                        "w-12 h-12 rounded-xl bg-gradient-to-br text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 " +
                        c.iconBg
                      }
                    >
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className={
                        "text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all " +
                        c.textHover
                      }
                    />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-slate-900 tracking-tight">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                    {c.desc}
                  </p>
                </div>

                {/* Bottom divider + color-matched job count */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span
                    className={
                      "inline-flex items-center px-2.5 py-1 rounded-md border text-xs font-semibold " +
                      c.pill
                    }
                  >
                    {count} {count === 1 ? "job" : "jobs"}
                  </span>
                  <span
                    className={
                      "text-xs font-medium text-slate-500 transition-colors " +
                      c.textHover
                    }
                  >
                    Explore
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
