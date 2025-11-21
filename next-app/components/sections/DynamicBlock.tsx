"use client";

import Image from "next/image";
import Link from "next/link";

interface Block {
  id: string;
  type: string;
  settings: Record<string, any>;
}

interface DynamicBlockProps {
  block: Block;
  storeId: string;
}

export function DynamicBlock({ block, storeId }: DynamicBlockProps) {
  const { type, settings } = block;

  switch (type) {
    case "image":
      return (
        <div className="relative aspect-square rounded-lg overflow-hidden">
          {settings.image && (
            <Image
              src={settings.image}
              alt={settings.alt || "Carousel item"}
              fill
              className="object-cover"
            />
          )}
          {settings.link && (
            <Link href={settings.link} className="absolute inset-0" />
          )}
        </div>
      );

    case "product":
      // This would fetch and render a product card
      return (
        <div className="p-4 border rounded-lg">
          <p className="font-semibold">{settings.title || "Product"}</p>
          {settings.price && <p className="text-lg font-bold">${settings.price}</p>}
        </div>
      );

    case "text":
      return (
        <div className="p-6 bg-white rounded-lg shadow">
          {settings.title && <h3 className="text-xl font-bold mb-2">{settings.title}</h3>}
          {settings.content && <p>{settings.content}</p>}
        </div>
      );

    default:
      return null;
  }
}

