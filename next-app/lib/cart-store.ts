"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartItem {
  productId: string;
  quantity: number;
  storeId: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (productId: string, quantity: number, storeId: string) => Promise<void>;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: async (productId, quantity, storeId) => {
        const items = get().items;
        const existingItem = items.find(
          (item) => item.productId === productId && item.storeId === storeId
        );

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            items: [...items, { productId, quantity, storeId }],
          });
        }

        // Sync with server
        try {
          const sessionId = localStorage.getItem("sessionId") || crypto.randomUUID();
          localStorage.setItem("sessionId", sessionId);

          await fetch("/api/cart", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              productId,
              quantity,
              storeId,
              sessionId,
            }),
          });
        } catch (error) {
          console.error("Failed to sync cart:", error);
        }
      },
      removeItem: (productId) => {
        set({
          items: get().items.filter((item) => item.productId !== productId),
        });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          ),
        });
      },
      clearCart: () => {
        set({ items: [] });
      },
      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: "cart-storage",
    }
  )
);

