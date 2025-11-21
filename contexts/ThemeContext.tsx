import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Theme, PageSection } from '@/types/theme';
import { DEFAULT_THEME } from '@/types/theme';

interface ThemeContextType {
  theme: Theme;
  updateTheme: (updates: Partial<Theme>) => void;
  updateSettings: (settings: Partial<Theme['settings']>) => void;
  updateColors: (colors: Partial<Theme['settings']['colors']>) => void;
  updateTypography: (typography: Partial<Theme['settings']['typography']>) => void;
  updateSpacing: (spacing: string) => void;
  updateBorderRadius: (borderRadius: string) => void;
  updatePageSections: (page: keyof Theme['pages'], sections: PageSection[]) => void;
  addPageSection: (page: keyof Theme['pages'], section: PageSection) => void;
  updatePageSection: (page: keyof Theme['pages'], sectionId: string, updates: Partial<PageSection>) => void;
  deletePageSection: (page: keyof Theme['pages'], sectionId: string) => void;
  reorderPageSections: (page: keyof Theme['pages'], sectionIds: string[]) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children, initialTheme }: { children: ReactNode; initialTheme?: Theme }) {
  const [theme, setTheme] = useState<Theme>(initialTheme || DEFAULT_THEME);

  const updateTheme = useCallback((updates: Partial<Theme>) => {
    setTheme((prev) => ({ ...prev, ...updates }));
  }, []);

  const updateSettings = useCallback((settings: Partial<Theme['settings']>) => {
    setTheme((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...settings },
    }));
  }, []);

  const updateColors = useCallback((colors: Partial<Theme['settings']['colors']>) => {
    setTheme((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        colors: { ...prev.settings.colors, ...colors },
      },
    }));
  }, []);

  const updateTypography = useCallback((typography: Partial<Theme['settings']['typography']>) => {
    setTheme((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        typography: { ...prev.settings.typography, ...typography },
      },
    }));
  }, []);

  const updateSpacing = useCallback((spacing: string) => {
    setTheme((prev) => ({
      ...prev,
      settings: { ...prev.settings, spacing },
    }));
  }, []);

  const updateBorderRadius = useCallback((borderRadius: string) => {
    setTheme((prev) => ({
      ...prev,
      settings: { ...prev.settings, borderRadius },
    }));
  }, []);

  const updatePageSections = useCallback((page: keyof Theme['pages'], sections: PageSection[]) => {
    setTheme((prev) => ({
      ...prev,
      pages: { ...prev.pages, [page]: sections },
    }));
  }, []);

  const addPageSection = useCallback((page: keyof Theme['pages'], section: PageSection) => {
    setTheme((prev) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [page]: [...prev.pages[page], section],
      },
    }));
  }, []);

  const updatePageSection = useCallback(
    (page: keyof Theme['pages'], sectionId: string, updates: Partial<PageSection>) => {
      setTheme((prev) => ({
        ...prev,
        pages: {
          ...prev.pages,
          [page]: prev.pages[page].map((section) =>
            section.id === sectionId ? { ...section, ...updates } : section
          ),
        },
      }));
    },
    []
  );

  const deletePageSection = useCallback((page: keyof Theme['pages'], sectionId: string) => {
    setTheme((prev) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [page]: prev.pages[page].filter((section) => section.id !== sectionId),
      },
    }));
  }, []);

  const reorderPageSections = useCallback((page: keyof Theme['pages'], sectionIds: string[]) => {
    setTheme((prev) => {
      const sectionsMap = new Map(prev.pages[page].map((s) => [s.id, s]));
      const reorderedSections = sectionIds
        .map((id, index) => {
          const section = sectionsMap.get(id);
          return section ? { ...section, order: index } : null;
        })
        .filter((s): s is PageSection => s !== null);
      
      // Add any sections not in the reorder list (shouldn't happen, but just in case)
      const existingIds = new Set(sectionIds);
      prev.pages[page].forEach((section) => {
        if (!existingIds.has(section.id)) {
          reorderedSections.push(section);
        }
      });

      return {
        ...prev,
        pages: {
          ...prev.pages,
          [page]: reorderedSections.sort((a, b) => a.order - b.order),
        },
      };
    });
  }, []);

  const resetTheme = useCallback(() => {
    setTheme(DEFAULT_THEME);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        updateTheme,
        updateSettings,
        updateColors,
        updateTypography,
        updateSpacing,
        updateBorderRadius,
        updatePageSections,
        addPageSection,
        updatePageSection,
        deletePageSection,
        reorderPageSections,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

