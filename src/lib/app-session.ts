import { auth } from "@/lib/auth";
import {
  getDevBypassRoleFromCookies,
  resolveDevBypassUser,
} from "@/lib/dev-bypass.server";
import { cookies, headers } from "next/headers";

type AuthSession = Awaited<ReturnType<typeof auth.api.getSession>>;
export type AppSession = NonNullable<AuthSession>;

function buildDevBypassSession(
  user: Awaited<ReturnType<typeof resolveDevBypassUser>>
): AppSession | null {
  if (!user) {
    return null;
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  return {
    session: {
      id: `dev-bypass-${user.role}`,
      createdAt: now,
      updatedAt: now,
      expiresAt,
      token: "dev-bypass",
      ipAddress: undefined,
      userAgent: "dev-bypass",
      userId: user.id,
    },
    user,
  } as AppSession;
}

export async function getAppSession(): Promise<AppSession | null> {
  try {
    const requestHeaders = await headers();
    const authSession = await auth.api.getSession({
      headers: requestHeaders,
    });

    if (authSession?.user) {
      return authSession as AppSession;
    }
  } catch {
    // Fall through to the dev-only bypass resolver.
  }

  const cookieStore = await cookies();
  const role = getDevBypassRoleFromCookies(cookieStore);

  if (!role) {
    return null;
  }

  const user = await resolveDevBypassUser(role);
  return buildDevBypassSession(user);
}
