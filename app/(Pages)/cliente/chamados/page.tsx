"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { TicketTable } from "@/components/tickets/ticket-table";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { Button } from "@/components/ui/button";
import { listMyTickets } from "@/lib/api/tickets";
import type { Ticket } from "@/lib/types";

export default function ClienteChamadosPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listMyTickets();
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
    <AppShell role="CLIENTE" activeHref="/cliente/chamados">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-bold text-blue-dark">Meus chamados</h1>
          <Button href="/cliente/chamados/novo">Criar chamado</Button>
        </div>
        {loading ? <LoadingState /> : null}
        {error ? <ErrorState message={error} /> : null}
        {!loading && !error && tickets.length === 0 ? (
          <EmptyState message="Você ainda não abriu nenhum chamado." />
        ) : null}
        {!loading && !error && tickets.length > 0 ? (
          <TicketTable
            tickets={tickets}
            mode="cliente"
            detailHref={(ticket) => `/cliente/chamados/${ticket.id}`}
          />
        ) : null}
      </div>
    </AppShell>
  );
}
