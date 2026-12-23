"use client";

import { useEffect, useRef, useState } from "react";
import { Zap, Users, Check, Star } from "lucide-react";

function AnimatedNumber({ target, suffix = "", duration = 1600, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    let frameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out cubic for that smooth "boom" slowdown at the end
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [start, target, duration]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection({ total = 50 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Zap, target: total || 50, suffix: "+", label: "Live jobs" },
    { icon: Users, target: 3, suffix: "", label: "User roles" },
    { icon: Check, target: 100, suffix: "%", label: "Free for candidates" },
    { icon: Star, target: 24, suffix: "/7", label: "Apply anytime" },
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-20"
    >
      {/* Subtle radial glow for extra depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18),transparent_65%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className={`group transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95"
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-500/25 transition-all duration-300">
                <Icon size={24} className="text-blue-400" />
              </div>

              <p className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white to-blue-200 bg-clip-text text-transparent">
                <AnimatedNumber
                  target={s.target}
                  suffix={s.suffix}
                  duration={1500 + idx * 150}
                  start={visible}
                />
              </p>

              <p className="mt-1.5 text-sm font-medium text-slate-300">
                {s.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
