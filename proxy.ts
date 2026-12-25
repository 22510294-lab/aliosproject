import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const session = request.cookies.get("session")?.value;
  if (!session || session !== process.env.SESSION_SECRET) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = { matcher: "/dashboard/:path*" };