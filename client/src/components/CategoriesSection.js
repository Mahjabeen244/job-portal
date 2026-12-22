import Link from "next/link";
import {
  Code, Palette, Database, Megaphone, Cloud, PenLine, Headphones, TrendingUp, ArrowUpRight,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  { icon: Code, name: "Software Development", text: "Frontend, backend and full stack roles", search: "developer", grad: "from-blue-500 to-indigo-600", soft: "bg-blue-50 text-blue-600" },
  { icon: Palette, name: "Design & Creative", text: "UI/UX, product and graphic design", search: "designer", grad: "from-pink-500 to-rose-600", soft: "bg-pink-50 text-pink-600" },
  { icon: Database, name: "Data & Analytics", text: "Analysts, scientists and BI roles", search: "data", grad: "from-emerald-500 to-teal-600", soft: "bg-emerald-50 text-emerald-600" },
  { icon: Megaphone, name: "Marketing", text: "SEO, growth and social media", search: "marketing", grad: "from-orange-500 to-amber-600", soft: "bg-orange-50 text-orange-600" },
  { icon: Cloud, name: "DevOps & Cloud", text: "Infrastructure, SRE and cloud", search: "devops", grad: "from-cyan-500 to-sky-600", soft: "bg-cyan-50 text-cyan-600" },
  { icon: PenLine, name: "Content & Writing", text: "Writers, editors and copywriters", search: "writer", grad: "from-purple-500 to-fuchsia-600", soft: "bg-purple-50 text-purple-600" },
  { icon: Headphones, name: "Customer Support", text: "Help desk and customer success", search: "support", grad: "from-amber-500 to-orange-600", soft: "bg-amber-50 text-amber-600" },
  { icon: TrendingUp, name: "Sales", text: "Sales, accounts and business growth", search: "sales", grad: "from-rose-500 to-red-600", soft: "bg-rose-50 text-rose-600" },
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
    <section className="relative bg-gradient-to-b from-white via-slate-50 to-white py-24 overflow-hidden">
      <div className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold">
              Browse by field
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Explore jobs by <span className="text-blue-600">category</span>
            </h2>
            <p className="mt-4 text-slate-500 text-lg">
              Choose the field you love and see every open position, updated daily.
            </p>
          </div>
          <Link href="/jobs" className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-medium hover:bg-blue-600 transition">
            All categories <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((c, i) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.name}
                href={"/jobs?search=" + c.search}
                className="group relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-7 hover:border-transparent hover:shadow-2xl hover:shadow-slate-300/50 hover:-translate-y-2 transition-all duration-300"
              >
                {/* gradient that fills the card on hover */}
                <div className={"absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 " + c.grad} />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className={"w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-white/20 group-hover:text-white transition " + c.soft}>
                      <Icon size={26} />
                    </div>
                    <span className="w-9 h-9 rounded-full border border-slate-200 group-hover:border-white/40 group-hover:text-white text-slate-400 flex items-center justify-center transition">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>

                  <h3 className="mt-8 text-lg group-hover:text-white transition">{c.name}</h3>
                  <p className="mt-2 text-sm text-slate-500 group-hover:text-white/80 transition">{c.text}</p>

                  <div className="mt-6 pt-5 border-t border-slate-100 group-hover:border-white/20 flex items-center justify-between transition">
                    <span className="text-sm font-semibold text-slate-900 group-hover:text-white transition">
                      {counts[i]} open jobs
                    </span>
                    <span className="text-xs text-slate-400 group-hover:text-white/70 transition">0{i + 1}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
