"use client";

import { use, useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { AdditionalServiceForm } from "@/components/tickets/additional-service-form";
import { TicketDetailLoader } from "@/components/tickets/ticket-detail-loader";
import {
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { listServices } from "@/lib/api/services";
import type { Service } from "@/lib/types";

export default function TecnicoServicoAdicionalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const detailHref = `/tecnico/chamados/${id}`;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listServices();
        if (!cancelled) setServices(data.filter((s) => s.active));
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao carregar serviços");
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
      <TicketDetailLoader id={id} role="tecnico" />
      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} /> : null}
      {!loading && !error ? (
        <AdditionalServiceForm
          ticketId={id}
          detailHref={detailHref}
          services={services}
          defaultServiceId={services[0]?.id}
        />
      ) : null}
    </AppShell>
  );
}
