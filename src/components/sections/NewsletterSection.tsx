'use client';

import { Send } from "lucide-react";
import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Subscribing:", email);
    setEmail("");
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-[color:var(--brand-green)] px-6 py-10 text-white sm:px-8 sm:py-12">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Subscribe to Our Newsletter
        </h2>
        <p className="mt-3 text-white/80">
          Get exclusive deals, travel tips, and inspiration delivered to your inbox
        </p>
        <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
            required
          />
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[color:var(--brand-green)] transition hover:bg-white/90"
          >
            <Send className="h-4 w-4" />
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
