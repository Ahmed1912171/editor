"use client";

import type { PageSection } from "@/types/theme";

interface RichTextSectionProps {
  section: PageSection;
  storeId: string;
}

export function RichTextSection({ section }: RichTextSectionProps) {
  const { content, alignment, maxWidth } = section.settings;

  return (
    <div className="w-full py-12 px-4">
      <div
        className={`mx-auto ${maxWidth || "max-w-4xl"}`}
        style={{ textAlign: (alignment as string) || "left" }}
      >
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: content as string }}
        />
      </div>
    </div>
  );
}

