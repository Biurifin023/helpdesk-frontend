import { notFound } from "next/navigation";
import { ServiceForm } from "@/components/admin/service-form";
import { AppShell } from "@/components/layout/app-shell";
import { services } from "@/lib/mock-data";

export default async function EditarServicoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = services.find((s) => s.id === id);
  if (!service) notFound();

  return (
    <AppShell role="ADMIN" activeHref="/admin/servicos">
      <ServiceForm title="Editar serviço" service={service} />
    </AppShell>
  );
}
