const ADMIN_AUTH_KEY = "spectro_admin_auth";
/** Login e-mail (any casing accepted). */
const ADMIN_EMAIL = "bennanioptic@admin.com";
const ADMIN_PASSWORD = "admin";

export function tryAdminLogin(email: string, password: string): boolean {
  const ok =
    email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD;
  if (ok) {
    localStorage.setItem(ADMIN_AUTH_KEY, "1");
  }
  return ok;
}

export function isAdminAuthenticated(): boolean {
  return localStorage.getItem(ADMIN_AUTH_KEY) === "1";
}

export function logoutAdmin(): void {
  localStorage.removeItem(ADMIN_AUTH_KEY);
}
