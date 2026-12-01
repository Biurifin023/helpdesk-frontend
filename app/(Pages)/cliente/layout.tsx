import type { ReactNode } from "react";
import { RoleGuard } from "@/components/auth/role-guard";

export default function ClienteLayout({ children }: { children: ReactNode }) {
  return <RoleGuard allow={["CLIENTE"]}>{children}</RoleGuard>;
}
