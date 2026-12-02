"use client";

import { use, useEffect, useState } from "react";
import { TechnicianForm } from "@/components/admin/technician-form";
import { AppShell } from "@/components/layout/app-shell";
import {
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { getTechnician } from "@/lib/api/users";
import type { Technician } from "@/lib/types";

export default function EditarTecnicoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [technician, setTechnician] = useState<Technician | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const found = await getTechnician(id);
        if (!cancelled) {
          if (!found) setError("Técnico não encontrado");
          setTechnician(found);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao carregar técnico");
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
    <AppShell role="ADMIN" activeHref="/admin/tecnicos">
      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} /> : null}
      {technician ? (
        <TechnicianForm title="Editar técnico" technician={technician} />
      ) : null}
    </AppShell>
  );
}
