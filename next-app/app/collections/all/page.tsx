import { getStoreContext } from "@/lib/db";
import { getStoreProducts } from "@/lib/actions/products";
import { ProductCard } from "@/components/products/product-card";
import { notFound } from "next/navigation";

export default async function AllCollectionsPage() {
  const storeContext = await getStoreContext();

  if (!storeContext) {
    notFound();
  }

  const products = await getStoreProducts(50);

  return (
    <main className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">All Products</h1>
        {products.length === 0 ? (
          <p className="text-center text-secondary py-12">
            No products available.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

