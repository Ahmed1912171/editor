"use client";

import React from "react";
import type { PageSection } from "@/types/theme";

interface SectionEditorProps {
  section: PageSection;
  onUpdate: (updates: Partial<PageSection>) => void;
}

export function SectionEditor({ section, onUpdate }: SectionEditorProps) {
  const updateSetting = (key: string, value: any) => {
    onUpdate({
      settings: {
        ...section.settings,
        [key]: value,
      },
    });
  };

  const updateName = (name: string) => {
    onUpdate({ name });
  };

  // Render different inputs based on section type
  const renderTypeSpecificInputs = () => {
    switch (section.type) {
      case "hero":
        return (
          <>
            <InputField
              label="Title"
              value={section.settings.title || ""}
              onChange={(v) => updateSetting("title", v)}
            />
            <InputField
              label="Subtitle"
              value={section.settings.subtitle || ""}
              onChange={(v) => updateSetting("subtitle", v)}
            />
            <InputField
              label="Image URL"
              value={section.settings.image || ""}
              onChange={(v) => updateSetting("image", v)}
            />
            <InputField
              label="CTA Text"
              value={section.settings.ctaText || ""}
              onChange={(v) => updateSetting("ctaText", v)}
            />
            <InputField
              label="CTA Link"
              value={section.settings.ctaLink || ""}
              onChange={(v) => updateSetting("ctaLink", v)}
            />
          </>
        );
      case "image_banner":
        return (
          <>
            <InputField
              label="Image URL"
              value={section.settings.image || ""}
              onChange={(v) => updateSetting("image", v)}
            />
            <InputField
              label="Link (optional)"
              value={section.settings.link || ""}
              onChange={(v) => updateSetting("link", v)}
            />
            <InputField
              label="Alt Text"
              value={section.settings.alt || ""}
              onChange={(v) => updateSetting("alt", v)}
            />
          </>
        );
      case "rich_text":
        return (
          <>
            <TextareaField
              label="Content (HTML)"
              value={section.settings.content || ""}
              onChange={(v) => updateSetting("content", v)}
            />
            <SelectField
              label="Alignment"
              value={section.settings.alignment || "left"}
              onChange={(v) => updateSetting("alignment", v)}
              options={[
                { value: "left", label: "Left" },
                { value: "center", label: "Center" },
                { value: "right", label: "Right" },
              ]}
            />
          </>
        );
      case "featured_collection":
        return (
          <>
            <InputField
              label="Collection Handle"
              value={section.settings.collectionHandle || ""}
              onChange={(v) => updateSetting("collectionHandle", v)}
            />
            <InputField
              label="Title"
              value={section.settings.title || ""}
              onChange={(v) => updateSetting("title", v)}
            />
            <NumberField
              label="Limit"
              value={section.settings.limit || 4}
              onChange={(v) => updateSetting("limit", v)}
            />
          </>
        );
      case "product_grid":
        return (
          <>
            <InputField
              label="Title"
              value={section.settings.title || ""}
              onChange={(v) => updateSetting("title", v)}
            />
            <NumberField
              label="Limit"
              value={section.settings.limit || 8}
              onChange={(v) => updateSetting("limit", v)}
            />
            <NumberField
              label="Columns"
              value={section.settings.columns || 4}
              onChange={(v) => updateSetting("columns", v)}
            />
          </>
        );
      case "carousel":
        return (
          <>
            <TextareaField
              label="Image URLs (one per line)"
              value={
                Array.isArray(section.settings.images)
                  ? section.settings.images.join("\n")
                  : ""
              }
              onChange={(v) =>
                updateSetting(
                  "images",
                  v.split("\n").filter((line) => line.trim())
                )
              }
            />
            <CheckboxField
              label="Autoplay"
              checked={section.settings.autoplay || false}
              onChange={(v) => updateSetting("autoplay", v)}
            />
            <NumberField
              label="Interval (seconds)"
              value={section.settings.interval || 5}
              onChange={(v) => updateSetting("interval", v)}
            />
          </>
        );
      case "newsletter":
        return (
          <>
            <InputField
              label="Title"
              value={section.settings.title || ""}
              onChange={(v) => updateSetting("title", v)}
            />
            <InputField
              label="Subtitle"
              value={section.settings.subtitle || ""}
              onChange={(v) => updateSetting("subtitle", v)}
            />
            <InputField
              label="Placeholder"
              value={section.settings.placeholder || ""}
              onChange={(v) => updateSetting("placeholder", v)}
            />
            <InputField
              label="Button Text"
              value={section.settings.buttonText || ""}
              onChange={(v) => updateSetting("buttonText", v)}
            />
          </>
        );
      case "image_with_text":
        return (
          <>
            <InputField
              label="Image URL"
              value={section.settings.image || ""}
              onChange={(v) => updateSetting("image", v)}
            />
            <InputField
              label="Title"
              value={section.settings.title || ""}
              onChange={(v) => updateSetting("title", v)}
            />
            <TextareaField
              label="Text (HTML)"
              value={section.settings.text || ""}
              onChange={(v) => updateSetting("text", v)}
            />
            <InputField
              label="Button Text"
              value={section.settings.buttonText || ""}
              onChange={(v) => updateSetting("buttonText", v)}
            />
            <InputField
              label="Button Link"
              value={section.settings.buttonLink || ""}
              onChange={(v) => updateSetting("buttonLink", v)}
            />
            <SelectField
              label="Image Position"
              value={section.settings.imagePosition || "left"}
              onChange={(v) => updateSetting("imagePosition", v)}
              options={[
                { value: "left", label: "Left" },
                { value: "right", label: "Right" },
              ]}
            />
            <SelectField
              label="Text Alignment"
              value={section.settings.textAlignment || "left"}
              onChange={(v) => updateSetting("textAlignment", v)}
              options={[
                { value: "left", label: "Left" },
                { value: "center", label: "Center" },
                { value: "right", label: "Right" },
              ]}
            />
          </>
        );
      case "collage":
        return (
          <>
            <TextareaField
              label="Image URLs (one per line)"
              value={
                Array.isArray(section.settings.images)
                  ? section.settings.images.join("\n")
                  : ""
              }
              onChange={(v) =>
                updateSetting(
                  "images",
                  v.split("\n").filter((line) => line.trim())
                )
              }
            />
          </>
        );
      case "countdown_timer":
        return (
          <>
            <InputField
              label="Title"
              value={section.settings.title || ""}
              onChange={(v) => updateSetting("title", v)}
            />
            <InputField
              label="End Date (ISO format)"
              value={section.settings.endDate || ""}
              onChange={(v) => updateSetting("endDate", v)}
              type="datetime-local"
            />
            <InputField
              label="Expired Message"
              value={section.settings.message || ""}
              onChange={(v) => updateSetting("message", v)}
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="mt-4 space-y-4 border-t pt-4">
      <InputField
        label="Section Name"
        value={section.name}
        onChange={updateName}
      />
      {renderTypeSpecificInputs()}
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-theme text-sm"
      />
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-theme text-sm"
        rows={4}
      />
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value) || 0)}
        className="w-full px-3 py-2 border border-gray-300 rounded-theme text-sm"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-theme text-sm"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function CheckboxField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4"
      />
      <label className="text-sm font-medium">{label}</label>
    </div>
  );
}

