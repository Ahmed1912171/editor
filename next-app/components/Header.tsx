import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { getStoreContext } from "@/lib/db";
import { prisma } from "@/lib/db";

export async function Header() {
  const storeContext = await getStoreContext();
  
  if (!storeContext) {
    return null;
  }

  // Get cart count (simplified - you might want to use a cart store instead)
  const cartCount = 0; // TODO: Implement cart count

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold" style={{ color: "var(--color-primary)" }}>
            {storeContext.storeName}
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/collections/all"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/cart"
              className="relative text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-2 -right-2 text-xs rounded-full w-5 h-5 flex items-center justify-center text-white"
                  style={{ backgroundColor: "var(--color-accent)" }}
                >
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
