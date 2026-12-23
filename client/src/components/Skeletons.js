"use client";

export function AdminRowSkeleton({ count = 5 }) {
  return (
    <div className="grid gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm flex items-center justify-between gap-4 animate-pulse"
        >
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <div className="w-12 h-12 rounded-2xl bg-slate-200 shrink-0" />
            <div className="space-y-2 flex-1 max-w-sm">
              <div className="flex items-center gap-2">
                <div className="h-4 w-32 rounded-md bg-slate-200" />
                <div className="h-4 w-16 rounded-full bg-slate-100" />
              </div>
              <div className="h-3.5 w-48 rounded-md bg-slate-100" />
            </div>
          </div>
          <div className="h-8 w-24 rounded-full bg-slate-100 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function JobCardSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm space-y-4 animate-pulse"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2 flex-1">
              <div className="h-5 w-3/4 rounded-md bg-slate-200" />
              <div className="h-3.5 w-1/2 rounded-md bg-slate-100" />
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-100 shrink-0" />
          </div>
          <div className="flex gap-2">
            <div className="h-6 w-20 rounded-full bg-slate-100" />
            <div className="h-6 w-24 rounded-full bg-slate-100" />
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div className="h-4 w-20 rounded-md bg-slate-200" />
            <div className="h-8 w-20 rounded-full bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
