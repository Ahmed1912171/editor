import React from "react";
import Image from "next/image";
import type { PageSection } from "@/types/theme";

interface CollageSectionProps {
  section: PageSection;
}

export function CollageSection({ section }: CollageSectionProps) {
  const { images, layout } = section.settings;

  if (!images || !Array.isArray(images) || images.length === 0) {
    return null;
  }

  // Simple grid layout - can be enhanced with different layouts
  const gridCols =
    images.length === 1
      ? "grid-cols-1"
      : images.length === 2
      ? "grid-cols-2"
      : images.length === 3
      ? "grid-cols-3"
      : "grid-cols-2 md:grid-cols-4";

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className={`grid ${gridCols} gap-4`}>
          {images.map((image: string, index: number) => (
            <div
              key={index}
              className="relative w-full h-[300px] rounded-theme overflow-hidden"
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
    </section>
  );
}

