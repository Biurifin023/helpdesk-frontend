import { notFound } from "next/navigation";
import { TechnicianForm } from "@/components/admin/technician-form";
import { AppShell } from "@/components/layout/app-shell";
import { technicians } from "@/lib/mock-data";

export default async function EditarTecnicoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const technician = technicians.find((t) => t.id === id);
  if (!technician) notFound();

  return (
    <AppShell role="ADMIN" activeHref="/admin/tecnicos">
      <TechnicianForm title="Editar técnico" technician={technician} />
    </AppShell>
  );
}
