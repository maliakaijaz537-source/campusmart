
import type { UserRole } from "@/lib/session-token";

export function getDashboardPath(
  role: UserRole
): string {
  switch (role) {
    case "ADMIN":
      return "/admin";

    case "VENDOR":
      return "/vendor/dashboard";

    default:
      return "/account";
  }
}

export function getSafeRedirect(
  next: unknown,
  role: UserRole
): string {
  const fallback = getDashboardPath(role);

  if (
    typeof next !== "string" ||
    !next.startsWith("/") ||
    next.startsWith("//") ||
    /[\\\u0000-\u0020\u007f]/.test(next)
  ) {
    return fallback;
  }

  try {
    const base = "https://campusmart.invalid";
    const url = new URL(next, base);

    if (url.origin !== base) {
      return fallback;
    }

    const path = decodeURIComponent(url.pathname);

    if (
      path.startsWith("//") ||
      path.includes("\\") ||
      path.includes("%") ||
      /[\u0000-\u0020\u007f]/.test(path)
    ) {
      return fallback;
    }

    if (
      path === "/login" ||
      path.startsWith("/login/") ||
      path === "/register" ||
      path.startsWith("/register/") ||
      path === "/api" ||
      path.startsWith("/api/")
    ) {
      return fallback;
    }

    if (
      (path === "/admin" ||
        path.startsWith("/admin/")) &&
      role !== "ADMIN"
    ) {
      return fallback;
    }

    if (
      (path === "/vendor" ||
        path.startsWith("/vendor/")) &&
      role !== "VENDOR"
    ) {
      return fallback;
    }

    if (
      (path === "/account" ||
        path.startsWith("/account/")) &&
      role !== "BUYER"
    ) {
      return fallback;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
