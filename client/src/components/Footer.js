import Link from "next/link";
import { Mail, Phone, MapPin, Briefcase, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 mt-20">
      {/* newsletter strip */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="-translate-y-1/2 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-blue-900/40">
          <div className="text-white">
            <h3 className="text-2xl font-bold">Get daily job alerts</h3>
            <p className="mt-1 text-blue-100">New openings delivered to your inbox. No spam.</p>
          </div>
          <form className="flex w-full md:w-auto bg-white rounded-full p-1.5">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-72 px-5 py-2 outline-none bg-transparent text-slate-800 rounded-full"
            />
            <button type="button" className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800">
              Subscribe <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white">
              <Briefcase size={20} />
            </span>
            <span className="text-2xl font-extrabold text-white">
              Job<span className="text-blue-500">Portal</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-6">
            Find the right job or the right person. Search openings, apply in
            minutes and track every application in one place.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">For candidates</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/jobs" className="hover:text-white transition">Browse jobs</Link></li>
            <li><Link href="/register" className="hover:text-white transition">Create account</Link></li>
            <li><Link href="/my-applications" className="hover:text-white transition">My applications</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">For recruiters</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/recruiter/new" className="hover:text-white transition">Post a job</Link></li>
            <li><Link href="/recruiter" className="hover:text-white transition">Dashboard</Link></li>
            <li><Link href="/register" className="hover:text-white transition">Register as recruiter</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3"><Mail size={16} className="text-blue-500" /> support@jobportal.com</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-blue-500" /> +92 300 1234567</li>
            <li className="flex items-center gap-3"><MapPin size={16} className="text-blue-500" /> Lahore, Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} JobPortal. Built with Next.js, Express and MongoDB.
      </div>
    </footer>
  );
}
