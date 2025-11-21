"use client";

import React, { useState, useTransition } from "react";
import { addToCart } from "@/lib/actions/cart";
import { ShoppingCart } from "lucide-react";

interface AddToCartButtonProps {
  productId: string;
  disabled?: boolean;
}

export function AddToCartButton({ productId, disabled }: AddToCartButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    startTransition(async () => {
      await addToCart(productId, quantity);
      // Could show a toast notification here
    });
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          disabled={disabled}
          className="w-10 h-10 rounded-theme border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          -
        </button>
        <span className="w-12 text-center font-semibold">{quantity}</span>
        <button
          onClick={() => setQuantity(quantity + 1)}
          disabled={disabled}
          className="w-10 h-10 rounded-theme border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAddToCart}
        disabled={disabled || isPending}
        className="flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-theme font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ShoppingCart className="w-5 h-5" />
        {isPending ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}

