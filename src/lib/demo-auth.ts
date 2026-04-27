import type { NextRequest } from "next/server";
import { DEV_BYPASS_COOKIE } from "@/lib/dev-bypass";

export type DemoRole = "client" | "therapist" | "superadmin";

export const DEMO_ROLE_COOKIE = "betterminds_demo_role";
export const DEMO_PROVIDER_COOKIE = "betterminds_demo_provider";

function isDemoRole(value: string | undefined): value is DemoRole {
  return (
    value === "client" || value === "therapist" || value === "superadmin"
  );
}

export function setDemoSession(role: DemoRole, provider?: "facebook" | "google") {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${DEMO_ROLE_COOKIE}=${role}; Path=/; Max-Age=604800; SameSite=Lax`;

  if (provider) {
    document.cookie = `${DEMO_PROVIDER_COOKIE}=${provider}; Path=/; Max-Age=604800; SameSite=Lax`;
  }
}

export function clearDemoSession() {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${DEMO_ROLE_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  document.cookie = `${DEMO_PROVIDER_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  document.cookie = `${DEV_BYPASS_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function getDemoRoleFromRequest(request: NextRequest): DemoRole | null {
  const role = request.cookies.get(DEMO_ROLE_COOKIE)?.value;
  return isDemoRole(role) ? role : null;
}

export function getRolePath(role: DemoRole) {
  return role === "superadmin" ? "/admin" : `/${role}`;
}
