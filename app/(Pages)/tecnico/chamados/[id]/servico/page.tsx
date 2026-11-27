import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { AdditionalServiceForm } from "@/components/tickets/additional-service-form";
import { TicketDetail } from "@/components/tickets/ticket-detail";
import { services, tickets } from "@/lib/mock-data";

export default async function TecnicoServicoAdicionalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) notFound();

  const detailHref = `/tecnico/chamados/${ticket.id}`;

  return (
    <AppShell role="TÉCNICO" activeHref="/tecnico/chamados">
      <TicketDetail ticket={ticket} role="tecnico" />
      <AdditionalServiceForm
        detailHref={detailHref}
        services={services}
        defaultServiceId="s4"
      />
    </AppShell>
  );
}
