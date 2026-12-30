import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
export function middleware(req: NextRequest) {
  const p = req.nextUrl.pathname;
  if (p === "/") return NextResponse.redirect(new URL("/en", req.url));
  return NextResponse.next();
}
export const config = { matcher: ["/"] };
