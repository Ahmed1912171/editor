import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { getStoreContext } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, quantity, storeId, sessionId } = body;

    const storeContext = await getStoreContext();

    if (!storeContext || storeContext.storeId !== storeId) {
      return NextResponse.json({ error: "Invalid store" }, { status: 400 });
    }

    // Verify product exists and belongs to store
    const product = await prisma.product.findFirst({
      where: {
        id: productId,
        storeId,
        published: true,
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Check if item already in cart
    const existingItem = await prisma.cartItem.findFirst({
      where: {
        sessionId,
        productId,
        storeId,
      },
    });

    if (existingItem) {
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          sessionId,
          productId,
          storeId,
          quantity,
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cart error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json({ items: [] });
    }

    const storeContext = await getStoreContext();

    if (!storeContext) {
      return NextResponse.json({ error: "Store not found" }, { status: 404 });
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

    return NextResponse.json({ items });
  } catch (error) {
    console.error("Cart GET error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { itemId, sessionId } = body;

    const storeContext = await getStoreContext();

    if (!storeContext) {
      return NextResponse.json({ error: "Store not found" }, { status: 404 });
    }

    await prisma.cartItem.deleteMany({
      where: {
        id: itemId,
        sessionId,
        storeId: storeContext.storeId,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cart DELETE error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

