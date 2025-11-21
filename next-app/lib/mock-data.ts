import type { Theme } from "@/types/theme";
import { DEFAULT_THEME } from "@/types/theme";

// Hardcoded store data for development
export const MOCK_STORE = {
  id: "mock-store-1",
  name: "Demo Store",
  subdomain: "demo",
  customDomain: null,
  stripeAccountId: null,
  themeJson: {
    ...DEFAULT_THEME,
    pages: {
      home: [
        {
          id: "hero-1",
          type: "hero" as const,
          name: "Welcome Hero",
          settings: {
            title: "Welcome to Our Store",
            subtitle: "Discover amazing products at great prices",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
            ctaText: "Shop Now",
            ctaLink: "/collections/all",
          },
          order: 0,
        },
        {
          id: "product-grid-1",
          type: "product_grid" as const,
          name: "Featured Products",
          settings: {
            title: "Featured Products",
            limit: 8,
            columns: 4,
          },
          order: 1,
        },
      ],
      collection: [],
      product: [],
    },
  } as Theme,
};

export const MOCK_PRODUCTS = [
  {
    id: "product-1",
    storeId: "mock-store-1",
    title: "Classic T-Shirt",
    description: "A comfortable and stylish classic t-shirt made from 100% cotton.",
    price: "29.99",
    compareAtPrice: "39.99",
    handle: "classic-t-shirt",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
    ],
    inventory: 50,
    published: true,
  },
  {
    id: "product-2",
    storeId: "mock-store-1",
    title: "Denim Jacket",
    description: "A timeless denim jacket perfect for any season.",
    price: "79.99",
    compareAtPrice: null,
    handle: "denim-jacket",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
    ],
    inventory: 25,
    published: true,
  },
  {
    id: "product-3",
    storeId: "mock-store-1",
    title: "Sneakers",
    description: "Comfortable and stylish sneakers for everyday wear.",
    price: "89.99",
    compareAtPrice: "119.99",
    handle: "sneakers",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    ],
    inventory: 30,
    published: true,
  },
  {
    id: "product-4",
    storeId: "mock-store-1",
    title: "Backpack",
    description: "Durable and spacious backpack for all your adventures.",
    price: "59.99",
    compareAtPrice: null,
    handle: "backpack",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    ],
    inventory: 40,
    published: true,
  },
  {
    id: "product-5",
    storeId: "mock-store-1",
    title: "Watch",
    description: "Elegant timepiece with modern design.",
    price: "149.99",
    compareAtPrice: "199.99",
    handle: "watch",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    ],
    inventory: 15,
    published: true,
  },
  {
    id: "product-6",
    storeId: "mock-store-1",
    title: "Sunglasses",
    description: "Protect your eyes in style with these premium sunglasses.",
    price: "49.99",
    compareAtPrice: "69.99",
    handle: "sunglasses",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281fb19?w=800",
    ],
    inventory: 60,
    published: true,
  },
  {
    id: "product-7",
    storeId: "mock-store-1",
    title: "Hoodie",
    description: "Cozy and warm hoodie perfect for cooler days.",
    price: "64.99",
    compareAtPrice: null,
    handle: "hoodie",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
    ],
    inventory: 35,
    published: true,
  },
  {
    id: "product-8",
    storeId: "mock-store-1",
    title: "Jeans",
    description: "Classic fit jeans that never go out of style.",
    price: "69.99",
    compareAtPrice: "89.99",
    handle: "jeans",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
    ],
    inventory: 45,
    published: true,
  },
];

export const MOCK_COLLECTIONS = [
  {
    id: "collection-1",
    storeId: "mock-store-1",
    title: "Featured Products",
    description: "Our handpicked selection of featured products",
    handle: "featured",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
    published: true,
  },
  {
    id: "collection-2",
    storeId: "mock-store-1",
    title: "New Arrivals",
    description: "Check out our latest additions",
    handle: "new-arrivals",
    image: null,
    published: true,
  },
];

export const MOCK_PRODUCT_COLLECTIONS = [
  { productId: "product-1", collectionId: "collection-1" },
  { productId: "product-2", collectionId: "collection-1" },
  { productId: "product-3", collectionId: "collection-1" },
  { productId: "product-4", collectionId: "collection-1" },
];

// Check if we should use mock data (when DATABASE_URL is not set or in development)
export const USE_MOCK_DATA = !process.env.DATABASE_URL || process.env.NODE_ENV === "development";

