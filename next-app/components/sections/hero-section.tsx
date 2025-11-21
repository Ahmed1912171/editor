import React from "react";
import Link from "next/link";
import type { PageSection } from "@/types/theme";
import Image from "next/image";

interface HeroSectionProps {
  section: PageSection;
}

export function HeroSection({ section }: HeroSectionProps) {
  const { title, subtitle, image, ctaText, ctaLink } = section.settings;

  return (
    <section className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden">
      {image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt={title || "Hero"}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {title && (
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-xl md:text-2xl mb-8 text-white/90 drop-shadow-md">
            {subtitle}
          </p>
        )}
        {ctaText && ctaLink && (
          <Link
            href={ctaLink}
            className="inline-block bg-accent text-white px-8 py-4 rounded-theme text-lg font-semibold hover:opacity-90 transition-opacity"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
}

