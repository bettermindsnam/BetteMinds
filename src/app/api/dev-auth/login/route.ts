import { NextResponse } from "next/server";
import { DEMO_ROLE_COOKIE, getRolePath } from "@/lib/demo-auth";
import { DEV_BYPASS_COOKIE } from "@/lib/dev-bypass";
import {
  isDevBypassEnabled,
  matchesDevBypassCredentials,
  parseDevBypassRole,
  resolveDevBypassUser,
} from "@/lib/dev-bypass.server";

export async function POST(request: Request) {
  if (!isDevBypassEnabled()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const role = parseDevBypassRole(body?.role);
  const email = typeof body?.email === "string" ? body.email : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!role) {
    return NextResponse.json({ error: "A valid role is required" }, { status: 400 });
  }

  if (!matchesDevBypassCredentials(email, password)) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const user = await resolveDevBypassUser(role);

  if (!user) {
    return NextResponse.json(
      { error: `No ${role} user is available for the local bypass` },
      { status: 500 }
    );
  }

  const redirectTo = getRolePath(role);
  const response = NextResponse.json({ redirectTo, role, userId: user.id });
  const secure = new URL(request.url).protocol === "https:";
  const cookieOptions = {
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
    sameSite: "lax" as const,
    secure,
  };

  response.cookies.set(DEMO_ROLE_COOKIE, role, cookieOptions);
  response.cookies.set(DEV_BYPASS_COOKIE, role, cookieOptions);

  return response;
}
