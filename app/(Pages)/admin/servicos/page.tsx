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
import {
  activateService,
  deactivateService,
  listServices,
} from "@/lib/api/services";
import type { Service } from "@/lib/types";

const th = "px-4 py-3 text-left text-xs font-bold text-gray-400";

export default function AdminServicosPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await listServices();
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao listar serviços");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function onDeactivate(service: Service) {
    if (!service.active) return;
    if (!window.confirm(`Desativar o serviço "${service.name}"?`)) return;

    setBusyId(service.id);
    setError(null);
    try {
      const updated = await deactivateService(service.id);
      setServices((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao desativar serviço");
    } finally {
      setBusyId(null);
    }
  }

  async function onActivate(service: Service) {
    if (service.active) return;
    if (!window.confirm(`Reativar o serviço "${service.name}"?`)) return;

    setBusyId(service.id);
    setError(null);
    try {
      const updated = await activateService(service.id);
      setServices((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao reativar serviço");
    } finally {
      setBusyId(null);
    }
  }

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
        {!loading && services.length > 0 ? (
          <div className="overflow-x-auto rounded-[10px] border border-gray-500">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-500">
                  <th className={th}>Nome</th>
                  <th className={th}>Valor</th>
                  <th className={`${th} w-40`}>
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
                      <span className="flex items-center gap-2">
                        <EditLink href={`/admin/servicos/${service.id}/editar`} />
                        {service.active ? (
                          <Button
                            type="button"
                            variant="secondary"
                            className="h-8 px-3 text-xs"
                            disabled={busyId === service.id}
                            onClick={() => void onDeactivate(service)}
                          >
                            {busyId === service.id ? "..." : "Desativar"}
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            variant="secondary"
                            className="h-8 px-3 text-xs"
                            disabled={busyId === service.id}
                            onClick={() => void onActivate(service)}
                          >
                            {busyId === service.id ? "..." : "Reativar"}
                          </Button>
                        )}
                      </span>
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
