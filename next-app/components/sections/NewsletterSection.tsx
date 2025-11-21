"use client";

import { useState } from "react";
import type { PageSection } from "@/types/theme";

interface NewsletterSectionProps {
  section: PageSection;
  storeId: string;
}

export function NewsletterSection({ section }: NewsletterSectionProps) {
  const { title, subtitle, buttonText } = section.settings;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, storeId }),
      });

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="w-full py-16 px-4 bg-[var(--color-primary)] text-white">
      <div className="max-w-2xl mx-auto text-center">
        {title && <h2 className="text-3xl font-bold mb-4">{title as string}</h2>}
        {subtitle && <p className="mb-8 text-lg opacity-90">{subtitle as string}</p>}
        <form onSubmit={handleSubmit} className="flex gap-4 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-lg text-gray-900"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="px-6 py-3 bg-white text-[var(--color-primary)] rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {status === "loading" ? "..." : (buttonText as string) || "Subscribe"}
          </button>
        </form>
        {status === "success" && (
          <p className="mt-4 text-green-200">Thank you for subscribing!</p>
        )}
        {status === "error" && (
          <p className="mt-4 text-red-200">Something went wrong. Please try again.</p>
        )}
      </div>
    </div>
  );
}

