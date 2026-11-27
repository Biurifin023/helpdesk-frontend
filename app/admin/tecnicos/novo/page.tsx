import { TechnicianForm } from "@/components/admin/technician-form";
import { AppShell } from "@/components/layout/app-shell";

export default function NovoTecnicoPage() {
  return (
    <AppShell role="ADMIN" activeHref="/admin/tecnicos">
      <TechnicianForm title="Novo técnico" />
    </AppShell>
  );
}
