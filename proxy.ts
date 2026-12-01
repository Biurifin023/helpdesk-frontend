import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

type Role = "ADMIN" | "TECNICO" | "CLIENTE";

const ROLES: Role[] = ["ADMIN", "TECNICO", "CLIENTE"];

function homeByRole(role?: string | null) {
  if (role === "ADMIN") return "/admin/chamados";
  if (role === "TECNICO") return "/tecnico/chamados";
  if (role === "CLIENTE") return "/cliente/chamados";
  return "/login";
}

function isValidRole(role?: string | null): role is Role {
  return Boolean(role && ROLES.includes(role as Role));
}

function isAuthPage(pathname: string) {
  return pathname === "/login" || pathname === "/cadastro";
}

function requiredRole(pathname: string): Role | null {
  if (pathname.startsWith("/admin")) return "ADMIN";
  if (pathname.startsWith("/tecnico")) return "TECNICO";
  if (pathname.startsWith("/cliente")) return "CLIENTE";
  return null;
}

function clearSessionCookies(response: NextResponse) {
  response.cookies.set("helpdesk_token", "", { path: "/", maxAge: 0 });
  response.cookies.set("helpdesk_role", "", { path: "/", maxAge: 0 });
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("helpdesk_token")?.value;
  const role = request.cookies.get("helpdesk_role")?.value;
  const hasSession = Boolean(token && isValidRole(role));

  // Sessão quebrada (token sem role válido): limpa e manda ao login
  if (token && !isValidRole(role)) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    return clearSessionCookies(response);
  }

  if (!hasSession) {
    if (pathname === "/" || isAuthPage(pathname)) {
      if (pathname === "/") {
        return NextResponse.redirect(new URL("/login", request.url));
      }
      return NextResponse.next();
    }

    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Já logado: não fica em login/cadastro/home
  if (pathname === "/" || isAuthPage(pathname)) {
    return NextResponse.redirect(new URL(homeByRole(role), request.url));
  }

  const needed = requiredRole(pathname);
  if (needed && role !== needed) {
    return NextResponse.redirect(new URL(homeByRole(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/cadastro",
    "/admin/:path*",
    "/tecnico/:path*",
    "/cliente/:path*",
  ],
};
