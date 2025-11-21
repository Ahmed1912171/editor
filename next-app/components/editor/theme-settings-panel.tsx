"use client";

import React, { useState } from "react";
import { HexColorPicker } from "react-colorful";
import type { Theme } from "@/types/theme";

interface ThemeSettingsPanelProps {
  settings: Theme["settings"];
  onUpdate: (settings: Partial<Theme["settings"]>) => void;
}

export function ThemeSettingsPanel({
  settings,
  onUpdate,
}: ThemeSettingsPanelProps) {
  const [activeColorPicker, setActiveColorPicker] = useState<string | null>(null);

  const updateColor = (colorKey: keyof Theme["settings"]["colors"], value: string) => {
    onUpdate({
      colors: {
        ...settings.colors,
        [colorKey]: value,
      },
    });
  };

  const updateTypography = (
    key: keyof Theme["settings"]["typography"],
    value: string
  ) => {
    onUpdate({
      typography: {
        ...settings.typography,
        [key]: value,
      },
    });
  };

  return (
    <div className="p-4 space-y-6">
      <div>
        <h3 className="font-semibold mb-4">Colors</h3>
        <div className="space-y-4">
          {Object.entries(settings.colors).map(([key, value]) => (
            <div key={key}>
              <label className="block text-sm font-medium mb-2 capitalize">
                {key}
              </label>
              <div className="flex items-center gap-2">
                <div
                  className="w-12 h-12 rounded-theme border-2 border-gray-300 cursor-pointer"
                  style={{ backgroundColor: value }}
                  onClick={() =>
                    setActiveColorPicker(
                      activeColorPicker === key ? null : key
                    )
                  }
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) =>
                    updateColor(key as keyof Theme["settings"]["colors"], e.target.value)
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-theme"
                />
              </div>
              {activeColorPicker === key && (
                <div className="mt-2">
                  <HexColorPicker
                    color={value}
                    onChange={(color) =>
                      updateColor(key as keyof Theme["settings"]["colors"], color)
                    }
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Typography</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Base Font</label>
            <input
              type="text"
              value={settings.typography.baseFont}
              onChange={(e) => updateTypography("baseFont", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-theme"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Heading Font
            </label>
            <input
              type="text"
              value={settings.typography.headingFont}
              onChange={(e) => updateTypography("headingFont", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-theme"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Base Size
            </label>
            <input
              type="text"
              value={settings.typography.baseSize}
              onChange={(e) => updateTypography("baseSize", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-theme"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4">Spacing & Layout</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Spacing Unit</label>
            <input
              type="text"
              value={settings.spacing}
              onChange={(e) => onUpdate({ spacing: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-theme"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Border Radius
            </label>
            <input
              type="text"
              value={settings.borderRadius}
              onChange={(e) => onUpdate({ borderRadius: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-theme"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

