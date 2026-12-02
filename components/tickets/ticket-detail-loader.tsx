"use client";

import { useEffect, useState } from "react";
import { TicketDetail } from "@/components/tickets/ticket-detail";
import {
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { getTicket } from "@/lib/api/tickets";
import type { Ticket } from "@/lib/types";

type Props = {
  id: string;
  role: "tecnico" | "cliente" | "admin";
};

export function TicketDetailLoader({ id, role }: Props) {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getTicket(id);
        if (!cancelled) setTicket(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Chamado não encontrado");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <LoadingState label="Carregando chamado..." />;
  if (error) return <ErrorState message={error} />;
  if (!ticket) return <ErrorState message="Chamado não encontrado" />;

  return <TicketDetail ticket={ticket} role={role} />;
}
