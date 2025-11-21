"use client";

import Image from "next/image";
import Link from "next/link";
import type { PageSection } from "@/types/theme";

interface ImageWithTextSectionProps {
  section: PageSection;
  storeId: string;
}

export function ImageWithTextSection({ section }: ImageWithTextSectionProps) {
  const { image, title, text, buttonText, buttonLink, imagePosition } = section.settings;
  const isImageLeft = imagePosition === "left";

  return (
    <div className="w-full py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className={`flex flex-col md:flex-row gap-8 items-center ${isImageLeft ? "" : "md:flex-row-reverse"}`}>
          <div className="flex-1 relative aspect-square rounded-lg overflow-hidden">
            {image && (
              <Image
                src={image as string}
                alt={title as string || "Image"}
                fill
                className="object-cover"
              />
            )}
          </div>
          <div className="flex-1">
            {title && <h2 className="text-3xl font-bold mb-4">{title as string}</h2>}
            {text && (
              <div
                className="mb-6 prose max-w-none"
                dangerouslySetInnerHTML={{ __html: text as string }}
              />
            )}
            {buttonText && buttonLink && (
              <Link
                href={buttonLink as string}
                className="inline-block px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                {buttonText as string}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

