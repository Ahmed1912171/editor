import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { stores } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import type { Theme } from "@/types/theme";

export async function POST(request: NextRequest) {
  try {
    const { storeId, theme } = await request.json();

    if (!storeId || !theme) {
      return NextResponse.json(
        { error: "storeId and theme are required" },
        { status: 400 }
      );
    }

    // Validate theme structure
    if (theme.version !== "1.0.0") {
      return NextResponse.json(
        { error: "Invalid theme version" },
        { status: 400 }
      );
    }

    // Update store theme
    await db
      .update(stores)
      .set({
        themeJson: theme as Theme,
        updatedAt: new Date(),
      })
      .where(eq(stores.id, storeId));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating theme:", error);
    return NextResponse.json(
      { error: "Failed to update theme" },
      { status: 500 }
    );
  }
}

