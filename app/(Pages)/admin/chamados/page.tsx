import { AppShell } from "@/components/layout/app-shell";
import { TicketTable } from "@/components/tickets/ticket-table";
import { tickets } from "@/lib/mock-data";

export default function AdminChamadosPage() {
  return (
    <AppShell role="ADMIN" activeHref="/admin/chamados">
      <div className="flex flex-col gap-6">
        <h1 className="text-xl font-bold text-blue-dark">Chamados</h1>
        <TicketTable
          tickets={tickets}
          mode="admin"
          detailHref={(ticket) => `/admin/chamados/${ticket.id}`}
        />
      </div>
    </AppShell>
  );
}
