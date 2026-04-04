import { NextRequest, NextResponse } from "next/server";

export const config = {
  // Exclude auth routes, static assets, images, etc.
  matcher: ["/((?!api/sign-out|login|api|_next/static|_next/image|favicon.ico).*)"],
};

export function middleware(req: NextRequest) {
  const token = req.cookies.get("auth-token")?.value;

  // Validate the token
  if (token === "testing123!") {
    return NextResponse.next();
  }

  // Redirect to login if unauthenticated
  return NextResponse.redirect(new URL("/login", req.url));
}
