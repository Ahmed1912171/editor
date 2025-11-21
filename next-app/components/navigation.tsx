import React from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { getCartItems } from "@/lib/actions/cart";

export async function Navigation() {
  const cartItems = await getCartItems();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-primary">
            Store
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/collections/all"
              className="text-secondary hover:text-primary transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/cart"
              className="relative text-secondary hover:text-primary transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

