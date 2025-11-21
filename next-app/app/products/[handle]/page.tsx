import { getStoreContext } from "@/lib/db";
import { ThemeProvider } from "@/lib/theme-provider";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { prisma } from "@/lib/db/prisma";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import Image from "next/image";
import { AddToCartButton } from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const storeContext = await getStoreContext();

  if (!storeContext) {
    notFound();
  }

  const { theme, storeId } = storeContext;

  let product;
  
  // Use mock data if enabled
  if (!process.env.DATABASE_URL || process.env.NODE_ENV === "development") {
    const { MOCK_PRODUCTS } = await import("@/lib/db/mock-data");
    product = MOCK_PRODUCTS.find((p) => p.handle === handle && p.storeId === storeId);
  } else {
    product = await prisma.product.findFirst({
      where: {
        storeId,
        handle,
        published: true,
      },
    });
  }

  if (!product) {
    notFound();
  }

  const sections = theme.pages.product || [];
  const sortedSections = [...sections].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <ThemeProvider theme={theme}>
      <Header />
      <div className="min-h-screen">
        {/* Product Details */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {product.images.length > 0 ? (
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              ) : (
                <div className="aspect-square bg-gray-200 rounded-lg" />
              )}
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.slice(1, 5).map((image, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={`${product.title} ${index + 2}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
              <div className="mb-6">
                <span className="text-3xl font-bold">
                  ${Number(product.price).toFixed(2)}
                </span>
                {product.compareAtPrice && (
                  <span className="ml-4 text-xl text-gray-500 line-through">
                    ${Number(product.compareAtPrice).toFixed(2)}
                  </span>
                )}
              </div>
              {product.description && (
                <div
                  className="mb-8 prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              )}
              <AddToCartButton productId={product.id} storeId={storeId} />
              {product.inventory > 0 ? (
                <p className="mt-4 text-green-600">In Stock ({product.inventory} available)</p>
              ) : (
                <p className="mt-4 text-red-600">Out of Stock</p>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Sections */}
        {sortedSections.map((section) => (
          <SectionRenderer key={section.id} section={section} storeId={storeId} />
        ))}
      </div>
    </ThemeProvider>
  );
}
