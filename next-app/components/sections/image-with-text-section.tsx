import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { PageSection } from "@/types/theme";

interface ImageWithTextSectionProps {
  section: PageSection;
}

export function ImageWithTextSection({ section }: ImageWithTextSectionProps) {
  const {
    image,
    title,
    text,
    buttonText,
    buttonLink,
    imagePosition,
    textAlignment,
  } = section.settings;

  const isImageLeft = imagePosition === "left";
  const textAlign = textAlignment || "left";

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className={`flex flex-col ${
            isImageLeft ? "md:flex-row" : "md:flex-row-reverse"
          } gap-8 items-center`}
        >
          <div className="flex-1">
            {image && (
              <div className="relative w-full h-[400px] rounded-theme overflow-hidden">
                <Image
                  src={image}
                  alt={title || "Image"}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <div className="flex-1" style={{ textAlign }}>
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
            )}
            {text && (
              <div
                className="text-lg text-secondary mb-6"
                dangerouslySetInnerHTML={{ __html: text }}
              />
            )}
            {buttonText && buttonLink && (
              <Link
                href={buttonLink}
                className="inline-block bg-accent text-white px-6 py-3 rounded-theme font-semibold hover:opacity-90 transition-opacity"
              >
                {buttonText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

