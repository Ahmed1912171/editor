import React from "react";
import Link from "next/link";
import type { PageSection } from "@/types/theme";
import { getCollectionProducts } from "@/lib/actions/products";
import { ProductCard } from "@/components/products/product-card";

interface FeaturedCollectionSectionProps {
  section: PageSection;
}

export async function FeaturedCollectionSection({
  section,
}: FeaturedCollectionSectionProps) {
  const { collectionHandle, title, limit } = section.settings;

  if (!collectionHandle) return null;

  const products = await getCollectionProducts(collectionHandle, limit || 4);

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            {title}
          </h2>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

