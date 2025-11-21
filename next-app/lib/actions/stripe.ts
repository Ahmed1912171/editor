"use server";

import Stripe from "stripe";
import { getStoreContext } from "@/lib/db";
import { prisma } from "@/lib/db";
import type { CartItem } from "./cart";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY environment variable is required");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-11-20.acacia",
});

export async function createCheckoutSession(items: CartItem[]) {
  const storeContext = await getStoreContext();
  if (!storeContext) {
    throw new Error("Store context not found");
  }

  // Get store's Stripe account
  const store = await prisma.store.findUnique({
    where: { id: storeContext.storeId },
  });

  if (!store || !store.stripeAccountId) {
    throw new Error("Store Stripe account not configured");
  }

  const lineItems = items.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.productTitle,
        images: item.productImage ? [item.productImage] : [],
      },
      unit_amount: Math.round(parseFloat(item.productPrice) * 100), // Convert to cents
    },
    quantity: item.quantity,
  }));

  const session = await stripe.checkout.sessions.create(
    {
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/cart`,
      metadata: {
        storeId: storeContext.storeId,
      },
    },
    {
      stripeAccount: store.stripeAccountId,
    }
  );

  return {
    sessionId: session.id,
    url: session.url,
  };
}

export async function verifyCheckoutSession(sessionId: string) {
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status === "paid") {
    // Create order in database
    // This would be handled by a webhook in production
    return {
      success: true,
      session,
    };
  }

  return {
    success: false,
    session,
  };
}
