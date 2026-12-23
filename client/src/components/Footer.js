import Link from "next/link";
import { Mail, Phone, MapPin, Briefcase, ArrowUpRight, Sparkles } from "lucide-react";
import SubscribeBox from "./SubscribeBox";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-400 mt-16 border-t border-slate-800/80">
      {/* Subtle ambient glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[48rem] h-64 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Integrated Newsletter Row */}
        <div className="py-12 border-b border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={13} />
              Daily Alerts
            </span>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Never miss a great opportunity
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Get freshly posted roles delivered straight to your inbox. No spam, unsubscribe anytime.
            </p>
          </div>

          <SubscribeBox />
        </div>

        {/* Main Footer Links */}
        <div className="py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:pr-6">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/25 group-hover:scale-105 transition-transform">
                <Briefcase size={20} />
              </span>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                Job<span className="text-blue-400">Portal</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Find the right job or the right talent. Search live openings, apply in minutes, and track every application in one place.
            </p>
          </div>

          {/* Candidates */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white mb-5">
              For candidates
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/jobs"
                  className="group inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Browse jobs
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="group inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Create account
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/my-applications"
                  className="group inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  My applications
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Recruiters */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white mb-5">
              For recruiters
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/recruiter/new"
                  className="group inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Post a job
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/recruiter"
                  className="group inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Recruiter dashboard
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="group inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Register as recruiter
                  <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white mb-5">
              Contact
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href="mailto:support@jobportal.com"
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                    <Mail size={15} />
                  </span>
                  support@jobportal.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923001234567"
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                    <Phone size={15} />
                  </span>
                  +92 300 1234567
                </a>
              </li>
              <li className="inline-flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                  <MapPin size={15} />
                </span>
                Lahore, Pakistan
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
          <p>Built with Next.js, Express &amp; MongoDB</p>
        </div>
      </div>
    </footer>
  );
}
