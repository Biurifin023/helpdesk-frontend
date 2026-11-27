import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { TicketDetail } from "@/components/tickets/ticket-detail";
import { tickets } from "@/lib/mock-data";

export default async function TecnicoChamadoDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) notFound();

  return (
    <AppShell role="TÉCNICO" activeHref="/tecnico/chamados">
      <TicketDetail ticket={ticket} role="tecnico" />
    </AppShell>
  );
}
