import { PrismaClient } from "@prisma/client";
import { DEFAULT_THEME } from "../types/theme";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create a sample store
  const store = await prisma.store.create({
    data: {
      name: "Sample Store",
      subdomain: "sample",
      themeJson: DEFAULT_THEME,
    },
  });

  console.log(`Created store: ${store.name} (${store.subdomain})`);

  // Create a sample collection
  const collection = await prisma.collection.create({
    data: {
      storeId: store.id,
      title: "Featured Products",
      handle: "featured",
      description: "Our featured products",
      published: true,
    },
  });

  console.log(`Created collection: ${collection.title}`);

  // Create sample products
  const products = await prisma.product.createMany({
    data: [
      {
        storeId: store.id,
        title: "Sample Product 1",
        description: "This is a sample product description.",
        price: "29.99",
        compareAtPrice: "39.99",
        handle: "sample-product-1",
        images: ["https://via.placeholder.com/500"],
        inventory: 10,
        published: true,
      },
      {
        storeId: store.id,
        title: "Sample Product 2",
        description: "Another sample product.",
        price: "49.99",
        handle: "sample-product-2",
        images: ["https://via.placeholder.com/500"],
        inventory: 5,
        published: true,
      },
    ],
  });

  console.log(`Created ${products.count} products`);

  // Add products to collection
  const createdProducts = await prisma.product.findMany({
    where: { storeId: store.id },
  });

  await prisma.productCollection.createMany({
    data: createdProducts.map((product) => ({
      productId: product.id,
      collectionId: collection.id,
    })),
  });

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

