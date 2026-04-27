export type DevBypassRole = "client" | "therapist" | "superadmin";

export const DEV_BYPASS_COOKIE = "betterminds_dev_bypass_role";

type CookieValue = { value?: string } | undefined;
type CookieReader = {
  get: (name: string) => CookieValue;
};

export function isDevBypassRole(value: string | undefined): value is DevBypassRole {
  return value === "client" || value === "therapist" || value === "superadmin";
}

export function getDevBypassRole(cookies: CookieReader): DevBypassRole | null {
  const role = cookies.get(DEV_BYPASS_COOKIE)?.value;
  return isDevBypassRole(role) ? role : null;
}
