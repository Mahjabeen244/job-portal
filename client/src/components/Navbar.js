"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
    window.location.assign("/login");
  }

  // the dashboard link depends on the role
  let dashboard = null;
  if (user && user.role === "candidate") dashboard = { href: "/my-applications", label: "My Applications" };
  if (user && user.role === "recruiter") dashboard = { href: "/recruiter", label: "Dashboard" };
  if (user && user.role === "admin") dashboard = { href: "/admin", label: "Admin Panel" };

  const links = [
    { href: "/", label: "Home" },
    { href: "/jobs", label: "Find Jobs" },
  ];
  if (dashboard) links.push(dashboard);

  function linkClass(href) {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return active
      ? "text-blue-600 font-semibold"
      : "text-slate-600 hover:text-blue-600";
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-extrabold text-slate-900">
          Job<span className="text-blue-600">Portal</span>
        </Link>

        {/* desktop menu */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {!user && (
            <>
              <Link href="/login" className="px-4 py-2 text-slate-700 hover:text-blue-600">
                Log in
              </Link>
              <Link href="/register" className="px-5 py-2 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700">
                Sign up
              </Link>
            </>
          )}
          {user && (
            <>
              <span className="flex items-center gap-2 text-slate-700">
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                {user.name}
              </span>
              <button onClick={handleLogout} className="px-4 py-2 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100">
                Logout
              </button>
            </>
          )}
        </div>

        {/* mobile menu button */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
          {!user && (
            <>
              <Link href="/login" onClick={() => setOpen(false)}>Log in</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="text-blue-600 font-semibold">Sign up</Link>
            </>
          )}
          {user && (
            <button onClick={handleLogout} className="text-left text-red-600">Logout ({user.name})</button>
          )}
        </div>
      )}
    </header>
  );
}
