import React from "react";
import type { PageSection } from "@/types/theme";
import { getStoreProducts } from "@/lib/actions/products";
import { ProductCard } from "@/components/products/product-card";

interface ProductGridSectionProps {
  section: PageSection;
}

export async function ProductGridSection({
  section,
}: ProductGridSectionProps) {
  const { title, limit, columns } = section.settings;

  const products = await getStoreProducts(limit || 8);

  const gridCols =
    columns === 2
      ? "grid-cols-2"
      : columns === 3
      ? "grid-cols-3"
      : columns === 4
      ? "grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            {title}
          </h2>
        )}
        <div className={`grid ${gridCols} gap-6`}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

