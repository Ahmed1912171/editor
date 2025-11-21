import { NextRequest, NextResponse } from "next/server";
import { MOCK_PRODUCTS, USE_MOCK_DATA } from "@/lib/db/mock-data";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const ids = searchParams.get("ids");

  if (!ids) {
    return NextResponse.json({ products: [] });
  }

  const productIds = ids.split(",").filter(Boolean);

  if (USE_MOCK_DATA) {
    const products = MOCK_PRODUCTS.filter((p) => productIds.includes(p.id));
    return NextResponse.json({ products });
  }

  const products = await prisma.product.findMany({
    where: {
      id: { in: productIds },
    },
  });

  return NextResponse.json({ products });
}
