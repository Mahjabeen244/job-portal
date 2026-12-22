import Link from "next/link";

const colors = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-orange-100 text-orange-700",
  "bg-purple-100 text-purple-700",
  "bg-pink-100 text-pink-700",
  "bg-cyan-100 text-cyan-700",
];

// 80000 -> 80,000
function formatSalary(n) {
  if (!n || n <= 0) return "Not disclosed";
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function JobCard({ job }) {
  const color = colors[job.company.charCodeAt(0) % colors.length];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-lg hover:border-blue-300 transition flex flex-col">
      <div className="flex items-start gap-4">
        <div className={"w-12 h-12 shrink-0 rounded-lg flex items-center justify-center text-xl font-bold " + color}>
          {job.company.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900 line-clamp-2">{job.title}</h3>
          <p className="text-sm text-slate-500 truncate">{job.company}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 capitalize">{job.type}</span>
        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 line-clamp-1 max-w-full">
          📍 {job.location}
        </span>
      </div>

      <div className="mt-auto pt-5 flex items-center justify-between">
        <span className="text-sm text-slate-600">💰 {formatSalary(job.salary)}</span>
        <Link
          href={"/jobs/" + job._id}
          className="px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
        >
          View details
        </Link>
      </div>
    </div>
  );
}
