"use client";

import Image from "next/image";
import Link from "next/link";
import type { PageSection } from "@/types/theme";

interface ImageBannerSectionProps {
  section: PageSection;
  storeId: string;
}

export function ImageBannerSection({ section }: ImageBannerSectionProps) {
  const { image, link, alt, height } = section.settings;

  if (!image) return null;

  const content = (
    <div className={`relative w-full ${height || "h-64"} md:${height || "h-96"}`}>
      <Image
        src={image as string}
        alt={(alt as string) || "Banner"}
        fill
        className="object-cover"
      />
    </div>
  );

  if (link) {
    return <Link href={link as string}>{content}</Link>;
  }

  return content;
}

