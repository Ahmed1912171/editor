"use client";

import React, { useState, useCallback } from "react";
import type { Theme } from "@/types/theme";
import { ThemeSettingsPanel } from "./theme-settings-panel";
import { PageSectionsEditor } from "./page-sections-editor";
import { LivePreview } from "./live-preview";
import { Save, Eye, Settings } from "lucide-react";

interface ThemeEditorProps {
  initialTheme: Theme;
  storeId: string;
}

export function ThemeEditor({ initialTheme, storeId }: ThemeEditorProps) {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [activeTab, setActiveTab] = useState<"settings" | "sections" | "preview">("settings");
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const updateTheme = useCallback((updates: Partial<Theme>) => {
    setTheme((prev) => ({ ...prev, ...updates }));
  }, []);

  const updateSettings = useCallback((settings: Partial<Theme["settings"]>) => {
    setTheme((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...settings },
    }));
  }, []);

  const updatePageSections = useCallback(
    (page: keyof Theme["pages"], sections: Theme["pages"][typeof page]) => {
      setTheme((prev) => ({
        ...prev,
        pages: { ...prev.pages, [page]: sections },
      }));
    },
    []
  );

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("saving");

    try {
      const response = await fetch("/api/theme/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storeId, theme }),
      });

      if (!response.ok) {
        throw new Error("Failed to save theme");
      }

      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch (error) {
      setSaveStatus("error");
      console.error("Error saving theme:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold mb-4">Theme Editor</h1>
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActiveTab("settings")}
              className={`flex-1 px-4 py-2 rounded-theme text-sm font-medium transition-colors ${
                activeTab === "settings"
                  ? "bg-accent text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <Settings className="w-4 h-4 inline mr-2" />
              Settings
            </button>
            <button
              onClick={() => setActiveTab("sections")}
              className={`flex-1 px-4 py-2 rounded-theme text-sm font-medium transition-colors ${
                activeTab === "sections"
                  ? "bg-accent text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              Sections
            </button>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`w-full px-4 py-2 rounded-theme font-semibold transition-colors flex items-center justify-center gap-2 ${
              saveStatus === "saved"
                ? "bg-green-600 text-white"
                : saveStatus === "error"
                ? "bg-red-600 text-white"
                : "bg-accent text-white hover:opacity-90"
            } disabled:opacity-50`}
          >
            <Save className="w-4 h-4" />
            {saveStatus === "saving"
              ? "Saving..."
              : saveStatus === "saved"
              ? "Saved!"
              : saveStatus === "error"
              ? "Error"
              : "Save Theme"}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeTab === "settings" && (
            <ThemeSettingsPanel settings={theme.settings} onUpdate={updateSettings} />
          )}
          {activeTab === "sections" && (
            <PageSectionsEditor
              pages={theme.pages}
              onUpdate={updatePageSections}
            />
          )}
        </div>
      </div>

      {/* Preview */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="font-semibold flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Live Preview
          </h2>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent hover:underline"
          >
            Open in new tab
          </a>
        </div>
        <div className="flex-1 overflow-auto bg-gray-50">
          <LivePreview theme={theme} />
        </div>
      </div>
    </div>
  );
}

