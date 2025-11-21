"use client";

import React from "react";
import type { Theme } from "@/types/theme";
import { renderPageSections } from "@/components/sections/section-renderer";
import { ThemeProvider } from "@/lib/theme-provider";

interface LivePreviewProps {
  theme: Theme;
}

export function LivePreview({ theme }: LivePreviewProps) {
  return (
    <div className="w-full min-h-screen bg-white">
      <ThemeProvider theme={theme}>
        <div className="max-w-full">
          {renderPageSections(theme.pages.home || [])}
        </div>
      </ThemeProvider>
    </div>
  );
}

