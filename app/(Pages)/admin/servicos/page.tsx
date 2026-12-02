"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { EditLink } from "@/components/ui/icon-link";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { listServices } from "@/lib/api/services";
import type { Service } from "@/lib/types";

const th = "px-4 py-3 text-left text-xs font-bold text-gray-400";

export default function AdminServicosPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listServices();
        if (!cancelled) setServices(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao listar serviços");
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
    <AppShell role="ADMIN" activeHref="/admin/servicos">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-blue-dark">Serviços</h1>
          <Button href="/admin/servicos/novo">+ Novo</Button>
        </div>
        {loading ? <LoadingState /> : null}
        {error ? <ErrorState message={error} /> : null}
        {!loading && !error && services.length === 0 ? (
          <EmptyState message="Nenhum serviço cadastrado." />
        ) : null}
        {!loading && !error && services.length > 0 ? (
          <div className="overflow-x-auto rounded-[10px] border border-gray-500">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-500">
                  <th className={th}>Nome</th>
                  <th className={th}>Valor</th>
                  <th className={`${th} w-16`}>
                    <span className="sr-only">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr
                    key={service.id}
                    className="h-16 border-b border-gray-500 last:border-b-0"
                  >
                    <td className="px-4">
                      <span
                        className={`text-sm font-bold ${service.active ? "text-gray-200" : "text-gray-400"}`}
                      >
                        {service.name}
                      </span>
                      {!service.active ? (
                        <span className="ml-2 text-xs text-gray-400">
                          (inativo)
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 text-sm text-gray-200">{service.value}</td>
                    <td className="px-4">
                      <EditLink href={`/admin/servicos/${service.id}/editar`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}
