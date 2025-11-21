import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/actions/products";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.images && product.images.length > 0 ? product.images[0] : "/placeholder-product.jpg";
  const hasComparePrice = product.compareAtPrice && parseFloat(product.compareAtPrice) > parseFloat(product.price);

  return (
    <Link href={`/products/${product.handle}`} className="group">
      <div className="relative w-full aspect-square mb-4 rounded-theme overflow-hidden bg-gray-100">
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
        {product.title}
      </h3>
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold text-primary">
          {formatPrice(product.price)}
        </span>
        {hasComparePrice && (
          <span className="text-sm text-secondary line-through">
            {formatPrice(product.compareAtPrice!)}
          </span>
        )}
      </div>
    </Link>
  );
}

