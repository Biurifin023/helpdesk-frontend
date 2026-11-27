import { notFound } from "next/navigation";
import { ClientForm } from "@/components/admin/client-form";
import { AppShell } from "@/components/layout/app-shell";
import { clients } from "@/lib/mock-data";

export default async function EditarClientePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = clients.find((c) => c.id === id);
  if (!client) notFound();

  return (
    <AppShell role="ADMIN" activeHref="/admin/clientes">
      <ClientForm client={client} />
    </AppShell>
  );
}
