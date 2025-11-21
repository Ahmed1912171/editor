"use client";

import { useCart } from "@/lib/cart-store";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface CartProduct {
  id: string;
  title: string;
  price: string;
  images: string[];
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCart();
  const [products, setProducts] = useState<Record<string, CartProduct>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productIds = items.map((item) => item.productId);
        if (productIds.length === 0) {
          setLoading(false);
          return;
        }

        const response = await fetch(`/api/products?ids=${productIds.join(",")}`);
        const data = await response.json();
        
        const productMap: Record<string, CartProduct> = {};
        data.products.forEach((product: CartProduct) => {
          productMap[product.id] = product;
        });
        setProducts(productMap);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [items]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)] mx-auto mb-4"></div>
          <p>Loading cart...</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const total = items.reduce((sum, item) => {
    const product = products[item.productId];
    if (!product) return sum;
    return sum + Number(product.price) * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen">
      <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <div className="space-y-4 mb-8">
          {items.map((item) => {
            const product = products[item.productId];
            if (!product) return null;

            return (
              <div key={item.productId} className="flex gap-4 border rounded-lg p-4">
                <div className="relative w-24 h-24 flex-shrink-0">
                  {product.images[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.title}
                      fill
                      className="object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 rounded-lg" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">{product.title}</h3>
                  <p className="text-lg font-bold mb-2">${Number(product.price).toFixed(2)}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 min-w-[60px] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="border-t pt-6">
          <div className="flex justify-between text-2xl font-bold mb-6">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex gap-4">
            <Link
              href="/checkout"
              className="flex-1 px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg font-semibold text-center hover:opacity-90 transition-opacity"
            >
              Checkout
            </Link>
            <button
              onClick={clearCart}
              className="px-6 py-3 border rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
