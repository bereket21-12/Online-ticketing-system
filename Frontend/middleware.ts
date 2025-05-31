import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import { NEXTAUTH_SECRET } from "./lib/config/config";
import type { NextRequest } from "next/server";

export default async function middleware(req: NextRequest) {
  try {
    const token = (await getToken({ req, secret: NEXTAUTH_SECRET })) as {
      exp: number;
    } | null;
    console.log("Token:", token);

    if (!token) {
      console.log("No token found, redirecting to login page.");
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    const currentTime = Math.floor(Date.now() / 1000);

    if (token.exp < currentTime) {
      console.log("Token has expired, redirecting to login page.");
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Error in middleware:", error);
    return NextResponse.redirect(new URL("/error", req.url));
  }
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
