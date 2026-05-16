"use client";

import { useState, type FormEvent } from "react";

export default function ContactBox() {
  const [form, setForm] = useState({ name: "", phone: "", query: "" });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setForm({ name: "", phone: "", query: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to send. Try again."
      );
    }
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto animate-fade-in-up delay-800">
      {/* Heading */}
      <div className="text-center mb-4 sm:mb-5">
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
          <div className="h-[1px] w-5 sm:w-6 bg-[#333]" />
          <span className="text-[#555] text-[9px] sm:text-[10px] md:text-xs font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase">
            Got a Query?
          </span>
          <div className="h-[1px] w-5 sm:w-6 bg-[#333]" />
        </div>
        <p className="text-[#444] text-[11px] sm:text-xs md:text-sm">
          Drop your details — we&apos;ll get back to you.
        </p>
      </div>

      {/* Card */}
      <div className="bg-[#111] border border-[#1f1f1f] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6">
        {status === "success" ? (
          <div className="text-center py-3 sm:py-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-2.5 sm:mb-3">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-brand-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <p className="text-white font-bold text-sm">Message Sent!</p>
            <p className="text-[#555] text-[11px] sm:text-xs mt-1">
              We&apos;ll reach out to you soon.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-3 sm:mt-4 text-brand-500 hover:text-brand-400 text-xs font-semibold transition-colors"
            >
              Send another →
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3">
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your Name"
              className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#0a0a0a] border border-[#222] rounded-lg sm:rounded-xl text-white text-xs sm:text-sm placeholder:text-[#444] focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 transition-all"
            />

            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Phone Number"
              className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#0a0a0a] border border-[#222] rounded-lg sm:rounded-xl text-white text-xs sm:text-sm placeholder:text-[#444] focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 transition-all"
            />

            <textarea
              required
              rows={3}
              value={form.query}
              onChange={(e) => setForm({ ...form, query: e.target.value })}
              placeholder="Write your query..."
              className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#0a0a0a] border border-[#222] rounded-lg sm:rounded-xl text-white text-xs sm:text-sm placeholder:text-[#444] focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 transition-all resize-none"
            />

            {status === "error" && (
              <p className="text-red-400 text-[11px] sm:text-xs text-center">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-2.5 sm:py-3 bg-brand-500 hover:bg-brand-600 disabled:bg-brand-500/40 text-white font-bold text-xs sm:text-sm rounded-lg sm:rounded-xl transition-all flex items-center justify-center gap-2"
            >
              {status === "loading" ? (
                <>
                  <svg
                    className="animate-spin w-3.5 h-3.5 sm:w-4 sm:h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <svg
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                    />
                  </svg>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
