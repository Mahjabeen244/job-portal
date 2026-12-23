"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BriefcaseBusiness } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // read the saved user from the browser once, when the page loads
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(JSON.parse(saved));
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.assign("/");
  }

  // the dashboard link depends on the role
  let dashboard = null;
  if (user && user.role === "candidate") dashboard = { href: "/my-applications", label: "My Applications" };
  if (user && user.role === "recruiter") dashboard = { href: "/recruiter", label: "Dashboard" };
  if (user && user.role === "admin") dashboard = { href: "/admin", label: "Admin Panel" };

  const links = [{ href: "/", label: "Home" }];
  if (!user || user.role !== "admin") {
    links.push({
      href: "/jobs",
      label: user && user.role === "recruiter" ? "Browse Jobs" : "Find Jobs",
    });
  }
  if (dashboard) links.push(dashboard);

  function isActive(href) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/70 shadow-sm shadow-slate-200/40">
      <div className="relative w-full px-6 h-16 flex items-center justify-between">
        {/* LEFT: JobPortal logo with briefcase icon */}
        <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold text-slate-900">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-sm shadow-blue-600/25">
            <BriefcaseBusiness size={20} />
          </span>
          <span>
            Job<span className="text-blue-600">Portal</span>
          </span>
        </Link>

        {/* MIDDLE: navigation links with Framer Motion sliding pill */}
        <nav className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center gap-1 p-1 rounded-full bg-slate-100/90 border border-slate-200/70 text-sm">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-5 py-1.5 rounded-full transition-colors ${
                  active ? "text-white font-semibold" : "text-slate-600 hover:text-blue-600 font-medium"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-sm shadow-blue-600/25 -z-10"
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: user profile / login buttons */}
        <div className="hidden md:flex items-center gap-3 text-sm">
          {!user && (
            <>
              <Link href="/login" className="px-4 py-2 text-slate-700 hover:text-blue-600 font-medium transition">
                Login
              </Link>
              <Link href="/register" className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:opacity-95 transition shadow-sm shadow-blue-600/20">
                Register
              </Link>
            </>
          )}
          {user && (
            <>
              <span className="flex items-center gap-2.5 text-slate-800 font-medium">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-sm font-bold shadow-sm">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="px-4 py-1.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition font-medium cursor-pointer"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* mobile menu button */}
        <button className="md:hidden text-2xl text-slate-800" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-2">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={
                  active
                    ? "px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold"
                    : "px-4 py-2 rounded-full text-slate-600 hover:text-blue-600 font-medium"
                }
              >
                {l.label}
              </Link>
            );
          })}
          {!user && (
            <>
              <Link href="/login" onClick={() => setOpen(false)} className="px-4 py-2 text-slate-700">Login</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="px-4 py-2 text-blue-600 font-semibold">Register</Link>
            </>
          )}
          {user && (
            <button onClick={handleLogout} className="px-4 py-2 text-left text-red-600">Logout ({user.name})</button>
          )}
        </div>
      )}
    </header>
  );
}
