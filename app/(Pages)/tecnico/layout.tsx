import type { ReactNode } from "react";
import { RoleGuard } from "@/components/auth/role-guard";

export default function TecnicoLayout({ children }: { children: ReactNode }) {
  return <RoleGuard allow={["TECNICO"]}>{children}</RoleGuard>;
}
