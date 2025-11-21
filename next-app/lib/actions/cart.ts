"use server";

import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { getStoreContext } from "@/lib/db";
import { revalidatePath } from "next/cache";

function getSessionId(): string {
  const cookieStore = cookies();
  const sessionId = cookieStore.get("cart-session-id")?.value;
  
  // Only return existing session ID, don't create new one here
  // New session IDs will be created when needed in addToCart
  return sessionId || "";
}

function ensureSessionId(): string {
  const cookieStore = cookies();
  let sessionId = cookieStore.get("cart-session-id")?.value;

  if (!sessionId) {
    sessionId = crypto.randomUUID();
    cookieStore.set("cart-session-id", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
  }

  return sessionId;
}

export async function addToCart(productId: string, quantity: number = 1) {
  const storeContext = await getStoreContext();
  if (!storeContext) {
    throw new Error("Store context not found");
  }

  const sessionId = ensureSessionId();

  // Check if item already exists in cart
  const existingItem = await prisma.cartItem.findFirst({
    where: {
      sessionId,
      productId,
      storeId: storeContext.storeId,
    },
  });

  if (existingItem) {
    // Update quantity
    await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + quantity },
    });
  } else {
    // Add new item
    await prisma.cartItem.create({
      data: {
        sessionId,
        storeId: storeContext.storeId,
        productId,
        quantity,
      },
    });
  }

  revalidatePath("/cart");
}

export async function removeFromCart(cartItemId: string) {
  const sessionId = ensureSessionId();
  await prisma.cartItem.deleteMany({
    where: {
      id: cartItemId,
      sessionId,
    },
  });

  revalidatePath("/cart");
}

export async function updateCartItem(cartItemId: string, quantity: number) {
  if (quantity <= 0) {
    await removeFromCart(cartItemId);
    return;
  }

  const sessionId = ensureSessionId();
  await prisma.cartItem.updateMany({
    where: {
      id: cartItemId,
      sessionId,
    },
    data: { quantity },
  });

  revalidatePath("/cart");
}

export interface CartItem {
  id: string;
  productId: string;
  productTitle: string;
  productPrice: string;
  productImage: string | null;
  quantity: number;
}

export async function getCartItems(): Promise<CartItem[]> {
  const storeContext = await getStoreContext();
  if (!storeContext) return [];

  const sessionId = getSessionId();
  
  // If no session ID, return empty cart (don't create session just to read)
  if (!sessionId) {
    return [];
  }

  const items = await prisma.cartItem.findMany({
    where: {
      sessionId,
      storeId: storeContext.storeId,
    },
    include: {
      product: true,
    },
  });

  return items.map((item) => ({
    id: item.id,
    productId: item.productId,
    productTitle: item.product.title,
    productPrice: item.product.price.toString(),
    productImage: item.product.images.length > 0 ? item.product.images[0] : null,
    quantity: item.quantity,
  }));
}
