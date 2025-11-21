import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Middleware for multi-tenant routing
 * Note: Edge runtime doesn't support Prisma, so we just pass hostname
 * Server components will handle the actual store lookup
 */
export async function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  
  // Pass hostname to server components via headers
  const response = NextResponse.next();
  response.headers.set("x-hostname", hostname);

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
