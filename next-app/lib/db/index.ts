import { prisma } from "./prisma";
import type { Theme } from "@/types/theme";
import { MOCK_STORE, USE_MOCK_DATA } from "./mock-data";

export { prisma };

// Helper to get store by subdomain or custom domain
export async function getStoreByHost(hostname: string) {
  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    const host = hostname.split(":")[0];
    const parts = host.split(".");
    
    // Check if subdomain matches or if it's localhost
    if (host === "localhost" || host.includes("127.0.0.1") || parts[0] === "demo" || parts[0] === "localhost") {
      return MOCK_STORE;
    }
    return null;
  }

  // Remove port if present
  const host = hostname.split(":")[0];
  
  // Try custom domain first
  let store = await prisma.store.findUnique({
    where: { customDomain: host },
  });

  // Fall back to subdomain
  if (!store) {
    const parts = host.split(".");
    if (parts.length > 1 && parts[0] !== "localhost" && parts[0] !== "127") {
      const subdomain = parts[0];
      store = await prisma.store.findUnique({
        where: { subdomain },
      });
    }
  }

  return store;
}

// Helper to get store context with theme
export async function getStoreContext(hostname?: string) {
  // If hostname not provided, try to get from headers
  if (!hostname) {
    const { headers } = await import("next/headers");
    const headersList = await headers();
    hostname = headersList.get("x-hostname") || headersList.get("host") || "";
  }
  
  const store = await getStoreByHost(hostname);
  
  if (!store) {
    // Return mock store if no store found and using mock data
    if (USE_MOCK_DATA) {
      return {
        storeId: MOCK_STORE.id,
        storeName: MOCK_STORE.name,
        theme: MOCK_STORE.themeJson as Theme,
        stripeAccountId: MOCK_STORE.stripeAccountId,
      };
    }
    return null;
  }

  return {
    storeId: store.id,
    storeName: store.name,
    theme: (store as any).themeJson as Theme || MOCK_STORE.themeJson,
    stripeAccountId: (store as any).stripeAccountId || null,
  };
}
