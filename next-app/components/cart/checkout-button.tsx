"use client";

import React, { useState, useTransition } from "react";
import { createCheckoutSession } from "@/lib/actions/stripe";
import type { CartItem } from "@/lib/actions/cart";
import { Loader2 } from "lucide-react";

interface CheckoutButtonProps {
  items: CartItem[];
}

export function CheckoutButton({ items }: CheckoutButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = () => {
    setError(null);
    startTransition(async () => {
      try {
        const { url } = await createCheckoutSession(items);
        if (url) {
          window.location.href = url;
        } else {
          setError("Failed to create checkout session");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      }
    });
  };

  const total = items.reduce(
    (sum, item) => sum + parseFloat(item.productPrice) * item.quantity,
    0
  );

  return (
    <div className="w-full md:w-auto">
      {error && (
        <p className="text-red-600 mb-4 text-sm">{error}</p>
      )}
      <button
        onClick={handleCheckout}
        disabled={isPending || items.length === 0}
        className="w-full md:w-auto bg-accent text-white px-8 py-4 rounded-theme font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Processing...
          </>
        ) : (
          `Checkout ${formatPrice(total)}`
        )}
      </button>
    </div>
  );
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

