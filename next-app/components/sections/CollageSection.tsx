"use client";

import Image from "next/image";
import Link from "next/link";
import type { PageSection } from "@/types/theme";

interface CollageSectionProps {
  section: PageSection;
  storeId: string;
}

export function CollageSection({ section }: CollageSectionProps) {
  const { images, layout } = section.settings;
  const imageArray = (images as string[]) || [];

  if (imageArray.length === 0) return null;

  const layouts: Record<string, string> = {
    grid: "grid grid-cols-2 md:grid-cols-3 gap-4",
    masonry: "columns-2 md:columns-3 gap-4",
    single: "grid grid-cols-1",
  };

  const layoutClass = layouts[layout as string] || layouts.grid;

  return (
    <div className="w-full py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className={layoutClass}>
          {imageArray.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square rounded-lg overflow-hidden mb-4"
            >
              <Image
                src={image}
                alt={`Collage image ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

