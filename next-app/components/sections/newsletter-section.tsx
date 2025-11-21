"use client";

import React, { useState } from "react";
import type { PageSection } from "@/types/theme";

interface NewsletterSectionProps {
  section: PageSection;
}

export function NewsletterSection({ section }: NewsletterSectionProps) {
  const { title, subtitle, placeholder, buttonText } = section.settings;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // TODO: Implement newsletter subscription
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1000);
  };

  return (
    <section className="py-16 px-4 bg-secondary/10">
      <div className="max-w-2xl mx-auto text-center">
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        )}
        {subtitle && (
          <p className="text-lg text-secondary mb-8">{subtitle}</p>
        )}
        <form onSubmit={handleSubmit} className="flex gap-4 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder || "Enter your email"}
            required
            className="flex-1 px-4 py-3 rounded-theme border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-accent text-white px-6 py-3 rounded-theme font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {status === "loading"
              ? "Loading..."
              : status === "success"
              ? "Subscribed!"
              : buttonText || "Subscribe"}
          </button>
        </form>
        {status === "success" && (
          <p className="mt-4 text-green-600">Thanks for subscribing!</p>
        )}
      </div>
    </section>
  );
}

