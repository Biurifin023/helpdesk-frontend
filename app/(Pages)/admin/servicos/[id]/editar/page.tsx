"use client";

import { use, useEffect, useState } from "react";
import { ServiceForm } from "@/components/admin/service-form";
import { AppShell } from "@/components/layout/app-shell";
import {
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { listServices } from "@/lib/api/services";
import type { Service } from "@/lib/types";

export default function EditarServicoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const services = await listServices();
        const found = services.find((item) => item.id === id) ?? null;
        if (!cancelled) {
          if (!found) setError("Serviço não encontrado");
          setService(found);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao carregar serviço");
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

  return (
    <AppShell role="ADMIN" activeHref="/admin/servicos">
      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} /> : null}
      {service ? <ServiceForm title="Editar serviço" service={service} /> : null}
    </AppShell>
  );
}
