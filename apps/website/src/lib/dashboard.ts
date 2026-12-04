export function getDashboardOrigin() {
  const origin = process.env.DASHBOARD_ORIGIN;
  if (origin) return new URL(origin).origin;
  return process.env.NODE_ENV === "development" ? "http://127.0.0.1:3001" : null;
}
