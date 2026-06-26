import { NextResponse } from "next/server";
import type { NextRequest } from "next/request";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("ybr_admin_session");
  const { pathname } = request.nextUrl;

  // Intercept any request attempting to route into the administrative core
  if (pathname.startsWith("/admin")) {
    // Exclude the login sub-route from the loop to prevent infinite structural recursion
    if (pathname !== "/admin/login") {
      if (!token) {
        console.log("⚠️ SECURITY WARNING: Unauthorized interception. Rerouting to terminal.");
        return NextResponse.redirect(new URL("/admin/login", request.url));
      }
    }
  }

  return NextResponse.next();
}

// Configures the edge pattern matcher to target the admin directory paths
export const config = {
  matcher: ["/admin/:path*"],
};