"use server";

import { prisma } from "@/lib/db";
import { getStoreContext } from "@/lib/db";
import { MOCK_PRODUCTS, USE_MOCK_DATA } from "@/lib/db/mock-data";

export interface Product {
  id: string;
  title: string;
  description: string | null;
  price: string;
  compareAtPrice: string | null;
  handle: string;
  images: string[];
  inventory: number;
}

export async function getStoreProducts(limit: number = 20): Promise<Product[]> {
  const storeContext = await getStoreContext();
  if (!storeContext) return [];

  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    return MOCK_PRODUCTS.slice(0, limit).map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      price: p.price,
      compareAtPrice: p.compareAtPrice,
      handle: p.handle,
      images: p.images,
      inventory: p.inventory,
    }));
  }

  const products = await prisma.product.findMany({
    where: {
      storeId: storeContext.storeId,
      published: true,
    },
    take: limit,
  });

  return products.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    price: p.price.toString(),
    compareAtPrice: p.compareAtPrice?.toString() || null,
    handle: p.handle,
    images: p.images,
    inventory: p.inventory,
  }));
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  const storeContext = await getStoreContext();
  if (!storeContext) return null;

  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    const product = MOCK_PRODUCTS.find((p) => p.handle === handle);
    if (!product) return null;
    return {
      id: product.id,
      title: product.title,
      description: product.description,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      handle: product.handle,
      images: product.images,
      inventory: product.inventory,
    };
  }

  const product = await prisma.product.findFirst({
    where: {
      handle,
      storeId: storeContext.storeId,
      published: true,
    },
  });

  if (!product) return null;

  return {
    id: product.id,
    title: product.title,
    description: product.description,
    price: product.price.toString(),
    compareAtPrice: product.compareAtPrice?.toString() || null,
    handle: product.handle,
    images: product.images,
    inventory: product.inventory,
  };
}

export async function getCollectionProducts(
  collectionHandle: string,
  limit: number = 20
): Promise<Product[]> {
  const storeContext = await getStoreContext();
  if (!storeContext) return [];

  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    const { MOCK_COLLECTIONS, MOCK_PRODUCT_COLLECTIONS } = await import("@/lib/db/mock-data");
    const collection = MOCK_COLLECTIONS.find((c) => c.handle === collectionHandle);
    if (!collection) return [];

    const productIds = MOCK_PRODUCT_COLLECTIONS
      .filter((pc) => pc.collectionId === collection.id)
      .map((pc) => pc.productId);

    return MOCK_PRODUCTS.filter((p) => productIds.includes(p.id))
      .slice(0, limit)
      .map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        handle: p.handle,
        images: p.images,
        inventory: p.inventory,
      }));
  }

  // Find collection
  const collection = await prisma.collection.findFirst({
    where: {
      handle: collectionHandle,
      storeId: storeContext.storeId,
      published: true,
    },
  });

  if (!collection) return [];

  // Find products in collection
  const productCollections = await prisma.productCollection.findMany({
    where: {
      collectionId: collection.id,
    },
    take: limit,
    include: {
      product: true,
    },
  });

  return productCollections
    .filter((pc) => pc.product.published)
    .map((pc) => ({
      id: pc.product.id,
      title: pc.product.title,
      description: pc.product.description,
      price: pc.product.price.toString(),
      compareAtPrice: pc.product.compareAtPrice?.toString() || null,
      handle: pc.product.handle,
      images: pc.product.images,
      inventory: pc.product.inventory,
    }));
}
