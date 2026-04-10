// Empty middleware. Exists solely to prevent Next.js from inheriting the
// middleware from the parent promptheus workspace (which runs next-intl
// for other projects). Keep this file in place even if no middleware logic
// is needed.
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(_req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
