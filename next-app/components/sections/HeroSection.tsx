"use client";

import Image from "next/image";
import Link from "next/link";
import type { PageSection } from "@/types/theme";

interface HeroSectionProps {
  section: PageSection;
  storeId: string;
}

export function HeroSection({ section }: HeroSectionProps) {
  const { title, subtitle, image, ctaText, ctaLink } = section.settings;

  return (
    <div className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden">
      {image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={image as string}
            alt={title as string || "Hero"}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {title && (
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg">
            {title as string}
          </h1>
        )}
        {subtitle && (
          <p className="text-xl md:text-2xl mb-8 text-white/90 drop-shadow">
            {subtitle as string}
          </p>
        )}
        {ctaText && ctaLink && (
          <Link
            href={ctaLink as string}
            className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            {ctaText as string}
          </Link>
        )}
      </div>
    </div>
  );
}

