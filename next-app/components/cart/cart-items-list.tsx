"use client";

import React, { useTransition } from "react";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { updateCartItem, removeFromCart } from "@/lib/actions/cart";
import type { CartItem } from "@/lib/actions/cart";
import { Trash2 } from "lucide-react";

interface CartItemsListProps {
  items: CartItem[];
}

export function CartItemsList({ items }: CartItemsListProps) {
  const [isPending, startTransition] = useTransition();

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    startTransition(() => {
      updateCartItem(itemId, newQuantity);
    });
  };

  const handleRemove = (itemId: string) => {
    startTransition(() => {
      removeFromCart(itemId);
    });
  };

  const total = items.reduce(
    (sum, item) => sum + parseFloat(item.productPrice) * item.quantity,
    0
  );

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex gap-4 p-4 border border-gray-200 rounded-theme"
        >
          {item.productImage && (
            <div className="relative w-24 h-24 rounded-theme overflow-hidden bg-gray-100 flex-shrink-0">
              <Image
                src={item.productImage}
                alt={item.productTitle}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2">{item.productTitle}</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  disabled={isPending}
                  className="w-8 h-8 rounded-theme border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  disabled={isPending}
                  className="w-8 h-8 rounded-theme border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
                >
                  +
                </button>
              </div>
              <span className="font-semibold">
                {formatPrice(parseFloat(item.productPrice) * item.quantity)}
              </span>
            </div>
          </div>
          <button
            onClick={() => handleRemove(item.id)}
            disabled={isPending}
            className="p-2 text-red-600 hover:bg-red-50 rounded-theme disabled:opacity-50"
            aria-label="Remove item"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      ))}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-xl font-semibold">Total:</span>
          <span className="text-2xl font-bold">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}

