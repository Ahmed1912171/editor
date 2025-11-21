import { NextRequest, NextResponse } from "next/server";
import { getStoreContext } from "@/lib/db";
import { headers } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, storeId } = body;

    const storeContext = await getStoreContext();

    if (!storeContext || storeContext.storeId !== storeId) {
      return NextResponse.json({ error: "Invalid store" }, { status: 400 });
    }

    // Here you would integrate with your email service (e.g., Mailchimp, SendGrid)
    // For now, just log it
    console.log(`Newsletter signup: ${email} for store ${storeId}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

