"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { TicketTable } from "@/components/tickets/ticket-table";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { listAllTickets } from "@/lib/api/tickets";
import type { Ticket } from "@/lib/types";

export default function AdminChamadosPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listAllTickets();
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
    <AppShell role="ADMIN" activeHref="/admin/chamados">
      <div className="flex flex-col gap-6">
        <h1 className="text-xl font-bold text-blue-dark">Chamados</h1>
        {loading ? <LoadingState /> : null}
        {error ? <ErrorState message={error} /> : null}
        {!loading && !error && tickets.length === 0 ? (
          <EmptyState message="Nenhum chamado encontrado." />
        ) : null}
        {!loading && !error && tickets.length > 0 ? (
          <TicketTable
            tickets={tickets}
            mode="admin"
            detailHref={(ticket) => `/admin/chamados/${ticket.id}`}
          />
        ) : null}
      </div>
    </AppShell>
  );
}
