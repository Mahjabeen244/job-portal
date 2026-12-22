"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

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
      className="bg-white rounded-2xl shadow-xl p-3 flex flex-col md:flex-row gap-3"
    >
      <div className="flex items-center gap-2 flex-1 px-3 border border-slate-200 rounded-xl">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Job title or keyword"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full py-3 outline-none text-slate-800"
        />
      </div>
      <div className="flex items-center gap-2 flex-1 px-3 border border-slate-200 rounded-xl">
        <span>📍</span>
        <input
          type="text"
          placeholder="City or country"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full py-3 outline-none text-slate-800"
        />
      </div>
      <button
        type="submit"
        className="px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
      >
        Search Jobs
      </button>
    </form>
  );
}
