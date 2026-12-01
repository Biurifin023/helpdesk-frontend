export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333";

export function apiUrl(path: string): string {
  const base = API_URL.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
