import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getDemoRoleFromRequest, getRolePath } from "@/lib/demo-auth";

const SESSION_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
];

function hasSessionCookie(request: NextRequest) {
  return SESSION_COOKIE_NAMES.some((name) => request.cookies.has(name));
}

async function getSession(request: NextRequest) {
  try {
    const response = await fetch(
      `${request.nextUrl.origin}/api/auth/get-session`,
      {
        headers: {
          cookie: request.headers.get("cookie") ?? "",
        },
      }
    );

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch {
    return null;
  }
}

export default async function middleware(request: NextRequest) {
  const demoRole = getDemoRoleFromRequest(request);
  const session = hasSessionCookie(request) ? await getSession(request) : null;
  const activeRole = session?.user?.role ?? demoRole;

  if (!activeRole) {
    return NextResponse.redirect(new URL("/onboarding", request.url));
  }

  const { pathname } = request.nextUrl;
  const rolePath = getRolePath(activeRole);

  if (pathname.startsWith("/client") && activeRole !== "client") {
    return NextResponse.redirect(new URL(rolePath, request.url));
  }

  if (pathname.startsWith("/therapist") && activeRole !== "therapist") {
    return NextResponse.redirect(new URL(rolePath, request.url));
  }

  if (pathname.startsWith("/admin") && activeRole !== "superadmin") {
    return NextResponse.redirect(new URL(rolePath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/client/:path*", "/therapist/:path*", "/admin/:path*"],
};
