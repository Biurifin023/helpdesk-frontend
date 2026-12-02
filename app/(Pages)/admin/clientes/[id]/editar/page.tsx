"use client";

import { use, useEffect, useState } from "react";
import { ClientForm } from "@/components/admin/client-form";
import { AppShell } from "@/components/layout/app-shell";
import {
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { getClient } from "@/lib/api/users";
import type { Client } from "@/lib/types";

export default function EditarClientePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const found = await getClient(id);
        if (!cancelled) {
          if (!found) setError("Cliente não encontrado");
          setClient(found);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao carregar cliente");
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
    <AppShell role="ADMIN" activeHref="/admin/clientes">
      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} /> : null}
      {client ? <ClientForm client={client} /> : null}
    </AppShell>
  );
}
