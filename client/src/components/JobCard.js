"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight, Clock } from "lucide-react";

const themes = [
  {
    header: "bg-blue-50/90",
    logo: "from-blue-500 to-indigo-600 shadow-blue-500/25",
    badge: "bg-white/90 text-blue-700 border-blue-200/70",
    hoverBorder: "hover:border-blue-300 hover:shadow-blue-100",
    btn: "group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white",
    titleHover: "group-hover:text-blue-600",
  },
  {
    header: "bg-emerald-50/90",
    logo: "from-emerald-500 to-teal-600 shadow-emerald-500/25",
    badge: "bg-white/90 text-emerald-700 border-emerald-200/70",
    hoverBorder: "hover:border-emerald-300 hover:shadow-emerald-100",
    btn: "group-hover:bg-emerald-600 group-hover:border-emerald-600 group-hover:text-white",
    titleHover: "group-hover:text-emerald-600",
  },
  {
    header: "bg-rose-50/90",
    logo: "from-rose-500 to-pink-600 shadow-rose-500/25",
    badge: "bg-white/90 text-rose-700 border-rose-200/70",
    hoverBorder: "hover:border-rose-300 hover:shadow-rose-100",
    btn: "group-hover:bg-rose-600 group-hover:border-rose-600 group-hover:text-white",
    titleHover: "group-hover:text-rose-600",
  },
  {
    header: "bg-violet-50/90",
    logo: "from-violet-500 to-purple-600 shadow-violet-500/25",
    badge: "bg-white/90 text-violet-700 border-violet-200/70",
    hoverBorder: "hover:border-violet-300 hover:shadow-violet-100",
    btn: "group-hover:bg-violet-600 group-hover:border-violet-600 group-hover:text-white",
    titleHover: "group-hover:text-violet-600",
  },
  {
    header: "bg-amber-50/90",
    logo: "from-amber-500 to-orange-500 shadow-amber-500/25",
    badge: "bg-white/90 text-amber-700 border-amber-200/70",
    hoverBorder: "hover:border-amber-300 hover:shadow-amber-100",
    btn: "group-hover:bg-amber-500 group-hover:border-amber-500 group-hover:text-white",
    titleHover: "group-hover:text-amber-600",
  },
  {
    header: "bg-cyan-50/90",
    logo: "from-cyan-500 to-sky-600 shadow-cyan-500/25",
    badge: "bg-white/90 text-cyan-700 border-cyan-200/70",
    hoverBorder: "hover:border-cyan-300 hover:shadow-cyan-100",
    btn: "group-hover:bg-cyan-600 group-hover:border-cyan-600 group-hover:text-white",
    titleHover: "group-hover:text-cyan-600",
  },
];

function formatSalary(n) {
  if (!n || n <= 0) return "Salary not disclosed";
  return "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function JobCard({ job }) {
  const [isRecruiterOrAdmin, setIsRecruiterOrAdmin] = useState(false);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");
      const role = user?.role?.toLowerCase();
      if (role === "recruiter" || role === "admin") {
        setTimeout(() => setIsRecruiterOrAdmin(true), 0);
      }
    } catch {}
  }, []);

  const theme = themes[job.company.charCodeAt(0) % themes.length];

  return (
    <Link
      href={"/jobs/" + job._id}
      className={
        "group h-full bg-white rounded-3xl border border-slate-200/80 p-2.5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between " +
        theme.hoverBorder
      }
    >
      {/* Tinted top card section */}
      <div className={"rounded-2xl p-5 flex-1 flex flex-col " + theme.header}>
        <div className="flex items-start justify-between gap-3">
          <div
            className={
              "w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br text-white flex items-center justify-center text-lg font-bold shadow-lg " +
              theme.logo
            }
          >
            {job.company.charAt(0).toUpperCase()}
          </div>

          <span
            className={
              "inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-semibold capitalize " +
              theme.badge
            }
          >
            {job.type}
          </span>
        </div>

        <h3
          className={
            "mt-4 text-lg font-bold text-slate-900 leading-snug line-clamp-2 transition-colors " +
            theme.titleHover
          }
        >
          {job.title}
        </h3>
        <p className="text-sm font-medium text-slate-600 truncate mt-1">
          {job.company}
        </p>

        <div className="mt-auto pt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 max-w-[65%]">
            <MapPin size={14} className="text-slate-400 shrink-0" />
            <span className="truncate">{job.location}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} className="text-slate-400 shrink-0" />
            {new Date(job.createdAt).toLocaleDateString("en-GB")}
          </span>
        </div>
      </div>

      {/* Crisp white bottom footer */}
      <div className="px-4 py-3.5 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-slate-400">Salary</p>
          <p className="text-base font-bold text-slate-900 tracking-tight">
            {formatSalary(job.salary)}
          </p>
        </div>

        <span
          className={
            "inline-flex items-center gap-1 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-all duration-200 shrink-0 " +
            theme.btn
          }
        >
          {isRecruiterOrAdmin ? "View details" : "Apply"}
          <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}
