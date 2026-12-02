"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { TicketCard } from "@/components/tickets/ticket-card";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { listAssignedTickets } from "@/lib/api/tickets";
import type { Ticket, TicketStatus } from "@/lib/types";

const order: TicketStatus[] = ["progress", "open", "done"];

export default function TecnicoChamadosPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listAssignedTickets();
        if (!cancelled) setTickets(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao listar chamados");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppShell role="TÉCNICO" activeHref="/tecnico/chamados">
      <div className="flex flex-col gap-8">
        <h1 className="text-xl font-bold text-blue-dark">Meus chamados</h1>
        {loading ? <LoadingState /> : null}
        {error ? <ErrorState message={error} /> : null}
        {!loading && !error && tickets.length === 0 ? (
          <EmptyState message="Nenhum chamado atribuído a você." />
        ) : null}

        {!loading && !error
          ? order.map((status) => {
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
            })
          : null}
      </div>
    </AppShell>
  );
}
