'use client';

import { useState } from "react";
import Image from "next/image";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setIsSubscribed(false);
      }, 3000);
    }
  };

  return (
    <section className="py-8 sm:py-12">
      <div className="grid items-stretch gap-0 overflow-hidden rounded-xl border border-slate-200 shadow-lg sm:rounded-2xl lg:grid-cols-2">
        {/* Image Side */}
        <div className="relative h-[220px] overflow-hidden sm:h-[260px] lg:h-auto">
          <Image
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80"
            alt="Travel adventure"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
        </div>

        {/* Content Side */}
        <div className="flex min-w-0 flex-col justify-center bg-[color:var(--brand-mist)] p-5 sm:p-8 lg:p-12">
          <h2
            className="mb-3 break-words font-bold leading-tight text-slate-900"
            style={{ fontSize: "clamp(1.25rem, 2.5vw + 0.5rem, 2rem)" }}
          >
            Join Our Travel Community
          </h2>

          <p
            className="mb-5 break-words leading-6 text-slate-700 sm:mb-6"
            style={{ fontSize: "clamp(0.875rem, 1vw + 0.5rem, 1.125rem)" }}
          >
            Get exclusive deals, travel tips, and inspiration delivered to your inbox
          </p>

          {/* Subscription Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 lg:flex-row">
            <div className="relative min-w-0 flex-1">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm focus:border-[color:var(--brand-green)] focus:outline-none focus:ring-1 focus:ring-[color:var(--brand-green)] sm:h-12"
              />
            </div>
            <button
              type="submit"
              disabled={isSubscribed}
              className="h-11 w-full rounded-lg bg-[color:var(--brand-green)] px-6 text-center text-sm font-semibold text-white transition-all duration-300 hover:bg-[color:var(--brand-green)]/90 hover:shadow-lg disabled:opacity-70 sm:h-12 lg:w-auto lg:shrink-0 lg:px-8"
            >
              {isSubscribed ? "Subscribed!" : "Sign Up"}
            </button>
          </form>

          {isSubscribed && (
            <p className="mt-3 break-words text-sm font-medium text-[color:var(--brand-green)]">
              ✓ Thank you for subscribing! Check your inbox for exclusive deals.
            </p>
          )}

          <p className="mt-4 break-words text-xs leading-5 text-slate-600 sm:text-sm">
            By subscribing, you agree to our{" "}
            <a href="#" className="text-[color:var(--brand-green)] hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
