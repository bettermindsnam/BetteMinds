import { db } from "@/lib/db";
import {
  getDevBypassRole,
  isDevBypassRole,
  type DevBypassRole,
} from "@/lib/dev-bypass";

const DEV_BYPASS_ENABLED = "BETTERMINDS_DEV_BYPASS_ENABLED";
const DEV_BYPASS_EMAIL = "BETTERMINDS_DEV_BYPASS_EMAIL";
const DEV_BYPASS_PASSWORD = "BETTERMINDS_DEV_BYPASS_PASSWORD";

const ROLE_EMAIL_ENV: Record<DevBypassRole, string> = {
  client: "BETTERMINDS_DEV_BYPASS_CLIENT_EMAIL",
  therapist: "BETTERMINDS_DEV_BYPASS_THERAPIST_EMAIL",
  superadmin: "BETTERMINDS_DEV_BYPASS_ADMIN_EMAIL",
};

type CookieValue = { value?: string } | undefined;
type CookieReader = {
  get: (name: string) => CookieValue;
};

export function isDevBypassEnabled(): boolean {
  return (
    process.env.NODE_ENV !== "production" &&
    process.env[DEV_BYPASS_ENABLED] === "true" &&
    Boolean(process.env[DEV_BYPASS_EMAIL]) &&
    Boolean(process.env[DEV_BYPASS_PASSWORD])
  );
}

export function matchesDevBypassCredentials(email: string, password: string): boolean {
  if (!isDevBypassEnabled()) {
    return false;
  }

  return (
    email.trim() === process.env[DEV_BYPASS_EMAIL] &&
    password === process.env[DEV_BYPASS_PASSWORD]
  );
}

export function parseDevBypassRole(value: unknown): DevBypassRole | null {
  return typeof value === "string" && isDevBypassRole(value) ? value : null;
}

export function getDevBypassRoleFromCookies(cookies: CookieReader): DevBypassRole | null {
  if (!isDevBypassEnabled()) {
    return null;
  }

  return getDevBypassRole(cookies);
}

export async function resolveDevBypassUser(role: DevBypassRole) {
  const mappedEmail = process.env[ROLE_EMAIL_ENV[role]];

  if (mappedEmail) {
    const mappedUser = await db.user.findUnique({
      where: { email: mappedEmail },
    });

    if (mappedUser) {
      return mappedUser;
    }
  }

  const roleUser = await db.user.findFirst({
    where: { role },
    orderBy: { createdAt: "asc" },
  });

  if (roleUser) {
    return roleUser;
  }

  return db.user.findFirst({
    orderBy: { createdAt: "asc" },
  });
}
