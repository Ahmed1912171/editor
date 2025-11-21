"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-store";

interface AddToCartButtonProps {
  productId: string;
  storeId: string;
}

export function AddToCartButton({ productId, storeId }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      await addItem(productId, quantity, storeId);
      alert("Added to cart!");
    } catch (error) {
      console.error("Failed to add to cart:", error);
      alert("Failed to add to cart. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center border rounded-lg">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="px-4 py-2 hover:bg-gray-100"
        >
          -
        </button>
        <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="px-4 py-2 hover:bg-gray-100"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAddToCart}
        disabled={loading}
        className="flex-1 px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}

