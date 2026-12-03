import type { ReactNode } from "react";

export type SidebarRole = "ADMIN" | "TÉCNICO" | "CLIENTE";

export type NavItem = { label: string; href: string; icon: "tickets" | "users" | "clients" | "services" | "plus" };

export const navByRole: Record<SidebarRole, NavItem[]> = {
  ADMIN: [
    { label: "Chamados", href: "/admin/chamados", icon: "tickets" },
    { label: "Técnicos", href: "/admin/tecnicos", icon: "users" },
    { label: "Clientes", href: "/admin/clientes", icon: "clients" },
    { label: "Serviços", href: "/admin/servicos", icon: "services" },
  ],
  TÉCNICO: [{ label: "Meus chamados", href: "/tecnico/chamados", icon: "tickets" }],
  CLIENTE: [
    { label: "Meus chamados", href: "/cliente/chamados", icon: "tickets" },
    { label: "Criar chamado", href: "/cliente/chamados/novo", icon: "plus" },
  ],
};

export const profileByRole: Record<SidebarRole, string> = {
  ADMIN: "/admin/chamados",
  TÉCNICO: "/tecnico/perfil",
  CLIENTE: "/cliente/perfil",
};

export type SidebarUser = {
  name: string;
  email: string;
  initials: string;
  avatarUrl?: string | null;
};

export const userByRole: Record<SidebarRole, SidebarUser> = {
  ADMIN: { name: "Usuário Adm", email: "user.adm@test.com", initials: "UA" },
  TÉCNICO: { name: "Usuário Técnico", email: "user.tech@test.com", initials: "UT" },
  CLIENTE: { name: "Usuário Cliente", email: "user.client@test.com", initials: "UC" },
};

export type { ReactNode };
