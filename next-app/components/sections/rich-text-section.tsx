import React from "react";
import type { PageSection } from "@/types/theme";

interface RichTextSectionProps {
  section: PageSection;
}

export function RichTextSection({ section }: RichTextSectionProps) {
  const { content, alignment, maxWidth } = section.settings;

  if (!content) return null;

  const alignmentClass =
    alignment === "center"
      ? "text-center"
      : alignment === "right"
      ? "text-right"
      : "text-left";

  return (
    <section className="py-12 px-4">
      <div
        className={`mx-auto ${alignmentClass}`}
        style={{ maxWidth: maxWidth || "800px" }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </section>
  );
}

