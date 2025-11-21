import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { getStoreContext } from "@/lib/db";
import { headers } from "next/headers";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-12-18.acacia",
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, email } = body;

    const storeContext = await getStoreContext();

    if (!storeContext) {
      return NextResponse.json({ error: "Store not found" }, { status: 404 });
    }

    // Get cart items
    const cartItems = await prisma.cartItem.findMany({
      where: {
        sessionId,
        storeId: storeContext.storeId,
      },
      include: {
        product: true,
      },
    });

    if (cartItems.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      return sum + Number(item.product.price) * item.quantity;
    }, 0);

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // Convert to cents
      currency: "usd",
      metadata: {
        storeId: storeContext.storeId,
        sessionId,
      },
    });

    // Create order
    const order = await prisma.order.create({
      data: {
        storeId: storeContext.storeId,
        stripePaymentIntentId: paymentIntent.id,
        email,
        total: total.toString(),
        status: "pending",
        orderItems: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price.toString(),
          })),
        },
      },
    });

    // Clear cart
    await prisma.cartItem.deleteMany({
      where: {
        sessionId,
        storeId: storeContext.storeId,
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      orderId: order.id,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

