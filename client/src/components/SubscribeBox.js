"use client";

import { useState } from "react";
import { Send, Check, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function SubscribeBox() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch(`${API_URL}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setMessage(data.message || "Could not subscribe. Try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message || "Subscribed! Daily job alerts are on the way.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Make sure the backend is running.");
    }
  };

  return (
    <div className="w-full md:w-auto">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex items-center bg-white rounded-full p-1.5 shadow-lg max-w-md w-full md:min-w-[380px]"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") {
              setStatus("idle");
              setMessage("");
            }
          }}
          placeholder="Your email address"
          disabled={status === "loading"}
          className="flex-1 min-w-0 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-transparent rounded-full focus:outline-none [color-scheme:light] autofill:shadow-[inset_0_0_0_1000px_#ffffff] autofill:[-webkit-text-fill-color:#0f172a]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={`shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all cursor-pointer disabled:opacity-70 ${
            status === "success"
              ? "bg-emerald-600 hover:bg-emerald-600"
              : "bg-slate-950 hover:bg-blue-700"
          }`}
        >
          {status === "loading" ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Saving...
            </>
          ) : status === "success" ? (
            <>
              <Check size={15} />
              Subscribed
            </>
          ) : (
            <>
              Subscribe
              <Send size={14} />
            </>
          )}
        </button>
      </form>

      {message && (
        <p
          className={`mt-2 px-4 text-xs font-medium ${
            status === "success" ? "text-emerald-200" : "text-rose-200"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
