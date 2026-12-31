"use client";

import { useState } from "react";
import { ArrowRight, Mail, CheckCircle2 } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;
    setSubmitting(true);
    setError("");

    try {
      const token = await getTokenFromClient();
      const response = await fetch(`${API_BASE_URL}/newsletter`, {
        headers: {
          authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        method: "POST",

        body: JSON.stringify({ email }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not subscribe.");
      setSubscribed(true);
      setEmail("");
    } catch (subscribeError) {
      setError(
        subscribeError instanceof Error
          ? subscribeError.message
          : "Could not subscribe.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-background px-4 py-16 md:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#228B45] to-[#14573F] px-6 py-14 text-center text-white shadow-xl shadow-green-900/10 md:px-12 md:py-20">
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border-40 border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full border-50 border-white/5" />

          <div className="relative z-10 mx-auto max-w-2xl">
            {/* Icon */}
            <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur">
              <Mail size={30} />
            </div>

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-100">
              Stay Connected
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Never Miss an Event!
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-green-50/90 md:text-base">
              Subscribe to our newsletter and get the latest events, exciting
              opportunities, and community updates delivered straight to your
              inbox.
            </p>

            {/* Subscription Form */}
            {subscribed ? (
              <div className="mx-auto mt-9 flex max-w-lg items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/10 p-4">
                <CheckCircle2 size={22} />
                <p className="text-sm font-semibold">Thanks for subscribing!</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-9 flex max-w-lg flex-col gap-3 rounded-2xl bg-white p-2 shadow-lg sm:flex-row"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                  <Mail size={20} className="shrink-0 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="h-12 w-full min-w-0 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
                    aria-label="Email address"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#228B45] px-6 text-sm font-bold text-white transition-all hover:bg-[#176b34] active:scale-95"
                >
                  {submitting ? "Subscribing..." : "Subscribe"}
                  <ArrowRight size={17} />
                </button>
              </form>
            )}
            {error && (
              <p
                role="alert"
                className="mt-4 text-sm font-semibold text-red-100"
              >
                {error}
              </p>
            )}

            <p className="mt-5 text-xs text-green-100/80">
              No spam. Just meaningful updates. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
