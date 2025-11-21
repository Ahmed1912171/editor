/**
 * Database seed script
 * Run with: npx tsx scripts/seed.ts
 */

import { db } from "../lib/db";
import { stores, products, collections, productCollections } from "../lib/db/schema";
import { DEFAULT_THEME } from "../types/theme";

async function seed() {
  console.log("Seeding database...");

  try {
    // Create a test store
    const [store] = await db
      .insert(stores)
      .values({
        name: "Demo Store",
        subdomain: "demo",
        themeJson: DEFAULT_THEME,
      })
      .returning();

    console.log("Created store:", store.id);

    // Create a collection
    const [collection] = await db
      .insert(collections)
      .values({
        storeId: store.id,
        title: "Featured Products",
        handle: "featured",
        description: "Our featured products",
      })
      .returning();

    console.log("Created collection:", collection.id);

    // Create some products
    const productData = [
      {
        storeId: store.id,
        title: "Sample Product 1",
        description: "This is a sample product description.",
        price: "29.99",
        compareAtPrice: "39.99",
        handle: "sample-product-1",
        images: ["https://via.placeholder.com/800x800"],
        inventory: 10,
        published: true,
      },
      {
        storeId: store.id,
        title: "Sample Product 2",
        description: "Another great product.",
        price: "49.99",
        handle: "sample-product-2",
        images: ["https://via.placeholder.com/800x800"],
        inventory: 5,
        published: true,
      },
      {
        storeId: store.id,
        title: "Sample Product 3",
        description: "Premium quality product.",
        price: "79.99",
        compareAtPrice: "99.99",
        handle: "sample-product-3",
        images: ["https://via.placeholder.com/800x800"],
        inventory: 15,
        published: true,
      },
    ];

    const insertedProducts = await db
      .insert(products)
      .values(productData)
      .returning();

    console.log("Created products:", insertedProducts.length);

    // Add products to collection
    await db.insert(productCollections).values(
      insertedProducts.map((product) => ({
        productId: product.id,
        collectionId: collection.id,
      }))
    );

    console.log("Added products to collection");

    console.log("\n✅ Seeding completed!");
    console.log(`\nAccess your store at: http://demo.localhost:3000`);
    console.log(`Theme editor: http://demo.localhost:3000/admin/editor`);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seed();

