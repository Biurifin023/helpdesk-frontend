import { ServiceForm } from "@/components/admin/service-form";
import { AppShell } from "@/components/layout/app-shell";

export default function NovoServicoPage() {
  return (
    <AppShell role="ADMIN" activeHref="/admin/servicos">
      <ServiceForm title="Novo serviço" />
    </AppShell>
  );
}
