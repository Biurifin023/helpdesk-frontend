import { apiUrl } from "@/lib/api";

const TOKEN_KEY = "helpdesk_token";
const USER_KEY = "helpdesk_user";
const ROLE_COOKIE = "helpdesk_role";
const TOKEN_COOKIE = "helpdesk_token";
const SESSION_MAX_AGE = 60 * 60 * 8; // 8h

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "TECNICO" | "CLIENTE";
  avatarUrl?: string | null;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

type ApiErrorBody = {
  message?: string;
  errors?: Record<string, string[] | undefined>;
};

function setCookie(name: string, value: string, maxAge = SESSION_MAX_AGE) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function clearCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function saveSession(token: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  setCookie(TOKEN_COOKIE, token);
  setCookie(ROLE_COOKIE, user.role);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("helpdesk:session"));
  }
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  clearCookie(TOKEN_COOKIE);
  clearCookie(ROLE_COOKIE);
}

export function homeByRole(role?: string | null): string {
  if (role === "ADMIN") return "/admin/chamados";
  if (role === "TECNICO") return "/tecnico/chamados";
  if (role === "CLIENTE") return "/cliente/chamados";
  return "/login";
}

export function roleAllowed(role: string | null | undefined, allow: AuthUser["role"][]) {
  return Boolean(role && allow.includes(role as AuthUser["role"]));
}

export function authHeaders(): HeadersInit {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function parseError(res: Response): Promise<string> {
  try {
    const data = (await res.json()) as ApiErrorBody;
    if (data.message) return data.message;
  } catch {
    // ignore
  }
  return "Não foi possível concluir a solicitação";
}

export async function loginRequest(input: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(apiUrl("/auth/login"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    throw new Error(await parseError(res));
  }

  return (await res.json()) as AuthResponse;
}

export async function registerRequest(input: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(apiUrl("/auth/register"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    throw new Error(await parseError(res));
  }

  return (await res.json()) as AuthResponse;
}

export async function logoutRequest() {
  clearSession();
}
