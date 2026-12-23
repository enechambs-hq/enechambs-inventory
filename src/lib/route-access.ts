/**
 * Which paths may be opened without a staff token. Pure so it can be tested;
 * src/proxy.ts is the only caller.
 *
 * Matching is by whole path segment: "/login" and "/login/..." match, but
 * "/login-extra" and "/loginx" do not (the previous startsWith() check made
 * those public by accident). Anything not listed requires the staff token, so
 * a new route is protected by default.
 */

/** Staff entry points: always public. */
export const STAFF_PUBLIC_SECTIONS = ['/login', '/setup-password'] as const;

const inSection = (pathname: string, section: string): boolean =>
  pathname === section || pathname.startsWith(`${section}/`);

export function isPublicPath(pathname: string): boolean {
  return STAFF_PUBLIC_SECTIONS.some((s) => inSection(pathname, s));
}
