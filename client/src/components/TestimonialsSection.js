"use client";

import { useState, useEffect } from "react";
import { Star, Quote, MessageSquarePlus, X, Check } from "lucide-react";

const defaultReviews = [
  {
    id: "1",
    name: "Ayesha Khan",
    role: "Frontend Developer",
    rating: 5,
    text: "I found my job in two weeks. Tracking the status of each application was really easy.",
    avatar: "from-blue-600 to-indigo-600",
  },
  {
    id: "2",
    name: "Ali Raza",
    role: "HR Manager",
    rating: 5,
    text: "Posting a job and shortlisting candidates takes minutes. The dashboard is simple and clear.",
    avatar: "from-emerald-500 to-teal-600",
  },
  {
    id: "3",
    name: "Sara Ahmed",
    role: "UI/UX Designer",
    rating: 5,
    text: "The search filters are great. I found remote design jobs without scrolling through everything.",
    avatar: "from-violet-500 to-purple-600",
  },
];

const avatarColors = [
  "from-blue-600 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-violet-500 to-purple-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-500",
];

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState(defaultReviews);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Load any saved user reviews from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("jobportal_reviews");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviews([...parsed, ...defaultReviews]);
        }
      }
    } catch {}
  }, []);

  const avgRating = (
    reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length
  ).toFixed(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const newReview = {
      id: Date.now().toString(),
      name: name.trim(),
      role: role.trim() || "JobPortal User",
      rating,
      text: text.trim(),
      avatar: avatarColors[reviews.length % avatarColors.length],
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);

    // Save custom reviews locally until connected to POST /api/reviews
    try {
      const customOnly = updated.filter(
        (r) => !defaultReviews.some((d) => d.id === r.id)
      );
      localStorage.setItem("jobportal_reviews", JSON.stringify(customOnly));
    } catch {}

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setOpen(false);
      setName("");
      setRole("");
      setRating(5);
      setText("");
    }, 1200);
  };

  return (
    <section className="relative bg-slate-50/70 border-t border-slate-200/70 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header with rating summary & Add Review button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-700 text-xs font-semibold uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              What people say about{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                JobPortal
              </span>
            </h2>
            <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={15} fill="currentColor" />
                ))}
              </div>
              <span className="font-bold text-slate-900">{avgRating}</span>
              <span className="text-slate-400">·</span>
              <span>Based on {reviews.length} reviews</span>
            </div>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <MessageSquarePlus size={17} />
            Write a review
          </button>
        </div>

        {/* Perfectly aligned cards */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((r) => (
            <div
              key={r.id}
              className="group relative h-full bg-white border border-slate-200/90 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        size={16}
                        fill={n <= r.rating ? "currentColor" : "none"}
                        className={n <= r.rating ? "text-amber-400" : "text-slate-200"}
                      />
                    ))}
                  </div>
                  <Quote
                    size={28}
                    className="text-slate-100 group-hover:text-blue-100 transition-colors"
                  />
                </div>

                <p className="mt-5 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                  “{r.text}”
                </p>
              </div>

              {/* Footer pinned cleanly to the bottom on every card */}
              <div className="mt-7 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                <div
                  className={
                    "w-11 h-11 rounded-full bg-gradient-to-br text-white flex items-center justify-center font-bold text-sm shadow-md shrink-0 " +
                    (r.avatar || avatarColors[0])
                  }
                >
                  {r.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-sm text-slate-900 truncate">
                    {r.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Review Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-7">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 flex items-center justify-center transition cursor-pointer"
            >
              <X size={16} />
            </button>

            {submitted ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Check size={28} />
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  Thank you for your feedback!
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Your review has been added to JobPortal.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Share your experience
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Rate JobPortal and help others know what to expect.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {/* Clickable Star Rating */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Your rating
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          type="button"
                          key={n}
                          onMouseEnter={() => setHoverRating(n)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(n)}
                          className="p-1 transition-transform hover:scale-125 cursor-pointer"
                        >
                          <Star
                            size={28}
                            fill={
                              n <= (hoverRating || rating)
                                ? "currentColor"
                                : "none"
                            }
                            className={
                              n <= (hoverRating || rating)
                                ? "text-amber-400"
                                : "text-slate-300"
                            }
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-sm font-semibold text-slate-700">
                        {hoverRating || rating}/5
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Your name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Hamza Ali"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Role
                      </label>
                      <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="e.g. Developer"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Feedback *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="How was your experience finding or posting a job?"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition cursor-pointer"
                  >
                    Submit review
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
