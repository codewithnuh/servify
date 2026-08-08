import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySession } from "@/lib/auth/jwt";

/**
 * Route protection:
 *  - `/account/*` requires a valid session; otherwise redirect to /login.
 *  - `/login` and `/signup` are skipped when a valid session exists.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const user = token ? await verifySession(token) : null;

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  const isProtected =
    pathname === "/account" || pathname.startsWith("/account/");

  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthPage && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/account";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/signup", "/account/:path*"],
};
