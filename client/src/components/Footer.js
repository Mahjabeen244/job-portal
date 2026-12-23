import Link from "next/link";
import { Mail, Phone, MapPin, Briefcase, Sparkles } from "lucide-react";
import SubscribeBox from "./SubscribeBox";

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-400 mt-20">
      {/* Floating Newsletter Card - Purple Pink Gradient */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative -translate-y-1/2 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-7 md:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_20px_50px_-15px_rgba(168,85,247,0.5)]">
          <div className="absolute -left-10 -top-10 w-44 h-44 rounded-full bg-white/15 blur-2xl pointer-events-none" />
          <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-pink-300/20 blur-2xl pointer-events-none" />

          <div className="relative text-white max-w-lg">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold uppercase tracking-wider mb-2">
              <Sparkles size={12} />
              Daily Alerts
            </span>
            <h3 className="text-2xl font-extrabold tracking-tight">
              Get daily job alerts
            </h3>
            <p className="mt-1 text-sm text-purple-100">
              Fresh openings delivered straight to your inbox. No spam.
            </p>
          </div>

          <div className="relative w-full lg:w-auto">
            <SubscribeBox />
          </div>
        </div>
      </div>

      {/* Main Footer Grid (Figma-inspired: Brand wide left + 3 balanced columns) */}
      <div className="max-w-7xl mx-auto px-4 -mt-2 pb-14 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand anchored on the left */}
        <div className="lg:col-span-4 lg:pr-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
              <Briefcase size={20} />
            </span>
            <span className="text-2xl font-extrabold text-white tracking-tight">
              Job<span className="text-blue-400">Portal</span>
            </span>
          </Link>

          <p className="mt-5 text-sm leading-7 text-slate-400 max-w-sm">
            Connecting skilled professionals with top companies worldwide. Search
            verified openings, apply with your resume in minutes, and track
            every application in real time.
          </p>
        </div>

        {/* Company (includes About Us) */}
        <div className="lg:col-span-2">
          <h4 className="text-sm font-bold text-white mb-5">Company</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/jobs" className="hover:text-white transition-colors">
                Browse Jobs
              </Link>
            </li>
            <li>
              <Link
                href="/my-applications"
                className="hover:text-white transition-colors"
              >
                For Candidates
              </Link>
            </li>
            <li>
              <Link
                href="/recruiter"
                className="hover:text-white transition-colors"
              >
                For Employers
              </Link>
            </li>
            <li>
              <Link
                href="/recruiter/new"
                className="hover:text-white transition-colors"
              >
                Post a Job
              </Link>
            </li>
          </ul>
        </div>

        {/* Job Categories (linked to your real search query) */}
        <div className="lg:col-span-3">
          <h4 className="text-sm font-bold text-white mb-5">Job Categories</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/jobs?search=developer"
                className="hover:text-white transition-colors"
              >
                Software Development
              </Link>
            </li>
            <li>
              <Link
                href="/jobs?search=designer"
                className="hover:text-white transition-colors"
              >
                Design &amp; Creative
              </Link>
            </li>
            <li>
              <Link
                href="/jobs?search=data"
                className="hover:text-white transition-colors"
              >
                Data &amp; Analytics
              </Link>
            </li>
            <li>
              <Link
                href="/jobs?search=marketing"
                className="hover:text-white transition-colors"
              >
                Marketing &amp; Sales
              </Link>
            </li>
            <li>
              <Link
                href="/jobs?search=support"
                className="hover:text-white transition-colors"
              >
                Customer Support
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h4 className="text-sm font-bold text-white mb-5">Contact</h4>
          <ul className="space-y-3.5 text-sm">
            <li>
              <a
                href="mailto:support@jobportal.com"
                className="inline-flex items-center gap-3 hover:text-white transition-colors"
              >
                <Mail size={16} className="text-blue-400 shrink-0" />
                support@jobportal.com
              </a>
            </li>
            <li>
              <a
                href="tel:+923001234567"
                className="inline-flex items-center gap-3 hover:text-white transition-colors"
              >
                <Phone size={16} className="text-blue-400 shrink-0" />
                +92 300 1234567
              </a>
            </li>
            <li className="inline-flex items-center gap-3">
              <MapPin size={16} className="text-blue-400 shrink-0" />
              Lahore, Pakistan
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-800/80 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© Copyright JobPortal {new Date().getFullYear()}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="underline underline-offset-4 hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
