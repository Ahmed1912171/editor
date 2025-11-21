"use client";

import React, { createContext, useContext, useEffect } from "react";
import type { Theme } from "@/types/theme";

interface ThemeContextType {
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({
  children,
  theme,
}: {
  children: React.ReactNode;
  theme: Theme;
}) {
  useEffect(() => {
    // Apply theme CSS variables
    const root = document.documentElement;
    const { colors, typography, spacing, borderRadius } = theme.settings;

    root.style.setProperty("--color-primary", colors.primary);
    root.style.setProperty("--color-secondary", colors.secondary);
    root.style.setProperty("--color-background", colors.background);
    root.style.setProperty("--color-text", colors.text);
    root.style.setProperty("--color-accent", colors.accent);
    root.style.setProperty("--font-base", typography.baseFont);
    root.style.setProperty("--font-heading", typography.headingFont);
    root.style.setProperty("--font-size-base", typography.baseSize);
    root.style.setProperty("--spacing-unit", spacing);
    root.style.setProperty("--border-radius", borderRadius);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

