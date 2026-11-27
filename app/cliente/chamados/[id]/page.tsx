import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { TicketDetail } from "@/components/tickets/ticket-detail";
import { tickets } from "@/lib/mock-data";

export default async function ClienteChamadoDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) notFound();

  return (
    <AppShell role="CLIENTE" activeHref="/cliente/chamados">
      <TicketDetail ticket={ticket} role="cliente" />
    </AppShell>
  );
}
