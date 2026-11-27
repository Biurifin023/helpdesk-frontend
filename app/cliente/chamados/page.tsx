import { AppShell } from "@/components/layout/app-shell";
import { TicketTable } from "@/components/tickets/ticket-table";
import { tickets } from "@/lib/mock-data";

export default function ClienteChamadosPage() {
  return (
    <AppShell role="CLIENTE" activeHref="/cliente/chamados">
      <div className="flex flex-col gap-6">
        <h1 className="text-xl font-bold text-blue-dark">Meus chamados</h1>
        <TicketTable
          tickets={tickets}
          mode="cliente"
          detailHref={(ticket) => `/cliente/chamados/${ticket.id}`}
        />
      </div>
    </AppShell>
  );
}
