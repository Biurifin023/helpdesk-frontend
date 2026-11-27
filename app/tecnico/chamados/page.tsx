import { AppShell } from "@/components/layout/app-shell";
import { TicketCard } from "@/components/tickets/ticket-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { tickets, type TicketStatus } from "@/lib/mock-data";

const order: TicketStatus[] = ["progress", "open", "done"];

export default function TecnicoChamadosPage() {
  return (
    <AppShell role="TÉCNICO" activeHref="/tecnico/chamados">
      <div className="flex flex-col gap-8">
        <h1 className="text-xl font-bold text-blue-dark">Meus chamados</h1>

        {order.map((status) => {
          const group = tickets.filter((t) => t.status === status);
          if (group.length === 0) return null;
          return (
            <section key={status} className="flex flex-col gap-4">
              <StatusBadge status={status} className="w-fit" />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {group.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}
