"use client";

import React, { useState } from "react";
import type { Theme, PageSection } from "@/types/theme";
import { SectionEditor } from "./section-editor";
import { Plus, GripVertical, Trash2 } from "lucide-react";

interface PageSectionsEditorProps {
  pages: Theme["pages"];
  onUpdate: (
    page: keyof Theme["pages"],
    sections: Theme["pages"][typeof page]
  ) => void;
}

export function PageSectionsEditor({
  pages,
  onUpdate,
}: PageSectionsEditorProps) {
  const [activePage, setActivePage] = useState<keyof Theme["pages"]>("home");
  const [editingSection, setEditingSection] = useState<string | null>(null);

  const addSection = (type: PageSection["type"]) => {
    const newSection: PageSection = {
      id: crypto.randomUUID(),
      type,
      name: `${type} Section`,
      settings: {},
      order: pages[activePage].length,
    };

    onUpdate(activePage, [...pages[activePage], newSection]);
  };

  const updateSection = (sectionId: string, updates: Partial<PageSection>) => {
    onUpdate(
      activePage,
      pages[activePage].map((s) =>
        s.id === sectionId ? { ...s, ...updates } : s
      )
    );
  };

  const deleteSection = (sectionId: string) => {
    onUpdate(
      activePage,
      pages[activePage].filter((s) => s.id !== sectionId)
    );
  };

  const moveSection = (sectionId: string, direction: "up" | "down") => {
    const sections = [...pages[activePage]];
    const index = sections.findIndex((s) => s.id === sectionId);
    if (index === -1) return;

    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= sections.length) return;

    [sections[index], sections[newIndex]] = [sections[newIndex], sections[index]];
    sections[index].order = index;
    sections[newIndex].order = newIndex;

    onUpdate(activePage, sections);
  };

  const sortedSections = [...pages[activePage]].sort((a, b) => a.order - b.order);

  return (
    <div className="p-4">
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Page</h3>
        <div className="flex gap-2">
          {(["home", "collection", "product"] as const).map((page) => (
            <button
              key={page}
              onClick={() => setActivePage(page)}
              className={`px-4 py-2 rounded-theme text-sm font-medium capitalize transition-colors ${
                activePage === page
                  ? "bg-accent text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Add Section</h3>
        <div className="grid grid-cols-2 gap-2">
          {([
            "hero",
            "image_banner",
            "rich_text",
            "featured_collection",
            "product_grid",
            "carousel",
            "newsletter",
            "image_with_text",
            "collage",
            "countdown_timer",
          ] as const).map((type) => (
            <button
              key={type}
              onClick={() => addSection(type)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-theme hover:bg-gray-50 transition-colors"
            >
              {type.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Sections ({sortedSections.length})</h3>
        <div className="space-y-2">
          {sortedSections.map((section, index) => (
            <div
              key={section.id}
              className="border border-gray-200 rounded-theme p-3"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <GripVertical className="w-4 h-4 text-gray-400" />
                  <span className="font-medium">{section.name}</span>
                  <span className="text-xs text-secondary">({section.type})</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => moveSection(section.id, "up")}
                    disabled={index === 0}
                    className="text-sm text-secondary hover:text-primary disabled:opacity-50"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => moveSection(section.id, "down")}
                    disabled={index === sortedSections.length - 1}
                    className="text-sm text-secondary hover:text-primary disabled:opacity-50"
                  >
                    ↓
                  </button>
                  <button
                    onClick={() =>
                      setEditingSection(
                        editingSection === section.id ? null : section.id
                      )
                    }
                    className="text-sm text-accent hover:underline"
                  >
                    {editingSection === section.id ? "Close" : "Edit"}
                  </button>
                  <button
                    onClick={() => deleteSection(section.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {editingSection === section.id && (
                <SectionEditor
                  section={section}
                  onUpdate={(updates) => updateSection(section.id, updates)}
                />
              )}
            </div>
          ))}
          {sortedSections.length === 0 && (
            <p className="text-sm text-secondary text-center py-4">
              No sections added yet. Click a section type above to add one.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

