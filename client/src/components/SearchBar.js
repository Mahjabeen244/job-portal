"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin } from "lucide-react";

export default function SearchBar() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    router.push(
      "/jobs?search=" + encodeURIComponent(search) +
      "&location=" + encodeURIComponent(location)
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-2xl shadow-blue-900/30 p-2 flex flex-col md:flex-row gap-1.5"
    >
      <div className="flex items-center gap-2.5 flex-1 min-w-0 px-3 rounded-xl focus-within:bg-slate-50">
        <Search size={18} className="text-blue-600 shrink-0" />
        <input
          type="text"
          placeholder="Job title or skill"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full py-3 outline-none bg-transparent text-sm text-slate-800 placeholder:text-slate-400"
        />
      </div>
      <div className="hidden md:block w-px bg-slate-200 my-2" />
      <div className="flex items-center gap-2.5 flex-1 min-w-0 px-3 rounded-xl focus-within:bg-slate-50">
        <MapPin size={18} className="text-blue-600 shrink-0" />
        <input
          type="text"
          placeholder="City or remote"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full py-3 outline-none bg-transparent text-sm text-slate-800 placeholder:text-slate-400"
        />
      </div>
      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-600/30 transition"
      >
        Search Jobs
      </button>
    </form>
  );
}
