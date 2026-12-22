import Link from "next/link";
import { MapPin, Clock, Banknote, ArrowRight } from "lucide-react";

const colors = [
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-rose-500",
  "from-purple-500 to-fuchsia-600",
  "from-cyan-500 to-blue-600",
  "from-pink-500 to-rose-600",
];

const typeStyle = {
  "full-time": "bg-blue-50 text-blue-700",
  "part-time": "bg-amber-50 text-amber-700",
  internship: "bg-purple-50 text-purple-700",
  remote: "bg-emerald-50 text-emerald-700",
};

function formatSalary(n) {
  if (!n || n <= 0) return "Not disclosed";
  return "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function JobCard({ job }) {
  const color = colors[job.company.charCodeAt(0) % colors.length];

  return (
    <Link
      href={"/jobs/" + job._id}
      className="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:shadow-blue-100 hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 flex flex-col"
    >
      <div className="flex items-start gap-4">
        <div className={"w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br text-white flex items-center justify-center text-xl font-bold shadow-md " + color}>
          {job.company.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {job.title}
          </h3>
          <p className="text-sm text-slate-500 truncate mt-1">{job.company}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium">
        <span className={"px-3 py-1.5 rounded-full capitalize " + (typeStyle[job.type] || typeStyle["full-time"])}>
          {job.type}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <MapPin size={16} className="text-slate-400 shrink-0" />
          <span className="line-clamp-1">{job.location}</span>
        </p>
        <p className="flex items-center gap-2">
          <Banknote size={16} className="text-slate-400 shrink-0" />
          {formatSalary(job.salary)}
        </p>
        <p className="flex items-center gap-2">
          <Clock size={16} className="text-slate-400 shrink-0" />
          Posted {new Date(job.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100 mt-5">
        <span className="text-sm font-semibold text-blue-600">View details</span>
        <ArrowRight size={18} className="text-blue-600 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
