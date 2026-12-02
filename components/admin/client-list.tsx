"use client";

import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { EditLink, TrashLink } from "@/components/ui/icon-link";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { listClients } from "@/lib/api/users";
import type { Client } from "@/lib/types";

const th = "px-4 py-3 text-left text-xs font-bold text-gray-400";

export function ClientList() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listClients();
        if (!cancelled) setClients(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao listar clientes");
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
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-bold text-blue-dark">Clientes</h1>
      {loading ? <LoadingState /> : null}
      {error ? <ErrorState message={error} /> : null}
      {!loading && !error && clients.length === 0 ? (
        <EmptyState message="Nenhum cliente cadastrado." />
      ) : null}
      {!loading && !error && clients.length > 0 ? (
        <div className="overflow-x-auto rounded-[10px] border border-gray-500">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-500">
                <th className={th}>Nome</th>
                <th className={`${th} hidden sm:table-cell`}>E-mail</th>
                <th className={`${th} w-24`}>
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr
                  key={client.id}
                  className="h-16 border-b border-gray-500 last:border-b-0"
                >
                  <td className="px-3 lg:px-4">
                    <span className="flex items-center gap-3">
                      <Avatar initials={client.initials} size="md" />
                      <span className="text-sm font-bold text-gray-200">
                        {client.name}
                      </span>
                    </span>
                  </td>
                  <td className="hidden px-3 text-sm text-gray-300 sm:table-cell lg:px-4">
                    {client.email}
                  </td>
                  <td className="px-3 lg:px-4">
                    <span className="flex gap-2">
                      <TrashLink href={`/admin/clientes/${client.id}/excluir`} />
                      <EditLink href={`/admin/clientes/${client.id}/editar`} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
