import { MOCK_COLLECTIONS, MOCK_PRODUCT_COLLECTIONS, MOCK_PRODUCTS, USE_MOCK_DATA } from "@/lib/db/mock-data";
import { prisma } from "@/lib/db/prisma";
import type { PageSection } from "@/types/theme";
import Image from "next/image";
import Link from "next/link";

interface ProductGridSectionProps {
  section: PageSection;
  storeId: string;
}

export async function ProductGridSection({ section, storeId }: ProductGridSectionProps) {
  const { title, limit, collectionHandle } = section.settings;

  let products;

  if (USE_MOCK_DATA) {
    // Use mock data
    if (collectionHandle) {
      const collection = MOCK_COLLECTIONS.find(
        (c) => c.handle === collectionHandle && c.storeId === storeId
      );
      if (collection) {
        const productIds = MOCK_PRODUCT_COLLECTIONS
          .filter((pc) => pc.collectionId === collection.id)
          .map((pc) => pc.productId);
        products = MOCK_PRODUCTS.filter(
          (p) => productIds.includes(p.id) && p.storeId === storeId && p.published
        ).slice(0, limit || 12);
      } else {
        products = [];
      }
    } else {
      products = MOCK_PRODUCTS
        .filter((p) => p.storeId === storeId && p.published)
        .slice(0, limit || 12);
    }
  } else {
    // Use Prisma
    if (collectionHandle) {
      const collection = await prisma.collection.findFirst({
        where: {
          storeId,
          handle: collectionHandle as string,
          published: true,
        },
        include: {
          productCollections: {
            take: limit || 12,
            include: {
              product: {
                where: { published: true },
              },
            },
          },
        },
      });
      products = collection?.productCollections.map((pc) => pc.product) || [];
    } else {
      products = await prisma.product.findMany({
        where: {
          storeId,
          published: true,
        },
        take: limit || 12,
        orderBy: { createdAt: "desc" },
      });
    }
  }

  if (products.length === 0) return null;

  return (
    <div className="w-full py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2 className="text-3xl font-bold mb-8 text-center">{title as string}</h2>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.handle}`}
              className="group"
            >
              <div className="relative aspect-square mb-4 overflow-hidden rounded-lg">
                {product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200" />
                )}
              </div>
              <h3 className="font-semibold mb-1">{product.title}</h3>
              <p className="text-lg font-bold">
                ${Number(product.price).toFixed(2)}
                {product.compareAtPrice && (
                  <span className="ml-2 text-gray-500 line-through">
                    ${Number(product.compareAtPrice).toFixed(2)}
                  </span>
                )}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

