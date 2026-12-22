import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-2xl font-extrabold text-white">
            Job<span className="text-blue-500">Portal</span>
          </h3>
          <p className="mt-3 text-sm leading-6">
            Find the right job or the right person. Search thousands of
            openings, apply in minutes and track every application.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">For candidates</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/jobs" className="hover:text-white">Browse jobs</Link></li>
            <li><Link href="/register" className="hover:text-white">Create account</Link></li>
            <li><Link href="/my-applications" className="hover:text-white">My applications</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">For recruiters</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/recruiter/new" className="hover:text-white">Post a job</Link></li>
            <li><Link href="/recruiter" className="hover:text-white">Dashboard</Link></li>
            <li><Link href="/register" className="hover:text-white">Register as recruiter</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>support@jobportal.com</li>
            <li>Lahore, Pakistan</li>
            <li>Mon - Fri, 9am - 6pm</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} JobPortal. Built with Next.js, Express and MongoDB.
      </div>
    </footer>
  );
}
