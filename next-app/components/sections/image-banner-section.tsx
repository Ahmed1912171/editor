import React from "react";
import Image from "next/image";
import type { PageSection } from "@/types/theme";

interface ImageBannerSectionProps {
  section: PageSection;
}

export function ImageBannerSection({ section }: ImageBannerSectionProps) {
  const { image, link, alt } = section.settings;

  if (!image) return null;

  const content = (
    <div className="relative w-full h-[400px] md:h-[500px]">
      <Image
        src={image}
        alt={alt || "Banner"}
        fill
        className="object-cover"
      />
    </div>
  );

  if (link) {
    return <a href={link}>{content}</a>;
  }

  return content;
}

