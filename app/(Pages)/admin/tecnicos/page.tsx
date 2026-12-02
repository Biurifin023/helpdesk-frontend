"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { EditLink } from "@/components/ui/icon-link";
import { TimePill } from "@/components/ui/time-pill";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { listTechniciansWithAvailability } from "@/lib/api/users";
import type { Technician } from "@/lib/types";

const th = "px-4 py-3 text-left text-xs font-bold text-gray-400";

export default function AdminTecnicosPage() {
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listTechniciansWithAvailability();
        if (!cancelled) setTechnicians(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Erro ao listar técnicos");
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
    <AppShell role="ADMIN" activeHref="/admin/tecnicos">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-blue-dark">Técnicos</h1>
          <Button href="/admin/tecnicos/novo">+ Novo</Button>
        </div>
        {loading ? <LoadingState /> : null}
        {error ? <ErrorState message={error} /> : null}
        {!loading && !error && technicians.length === 0 ? (
          <EmptyState message="Nenhum técnico cadastrado." />
        ) : null}
        {!loading && !error && technicians.length > 0 ? (
          <div className="overflow-x-auto rounded-[10px] border border-gray-500">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-500">
                  <th className={th}>Nome</th>
                  <th className={`${th} hidden md:table-cell`}>E-mail</th>
                  <th className={th}>Disponibilidade</th>
                  <th className={`${th} w-16`}>
                    <span className="sr-only">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {technicians.map((tech) => {
                  const uniqueTimes = [...new Set(tech.availability)];
                  return (
                    <tr
                      key={tech.id}
                      className="h-16 border-b border-gray-500 last:border-b-0"
                    >
                      <td className="px-3 lg:px-4">
                        <span className="flex items-center gap-3">
                          <Avatar initials={tech.initials} size="md" />
                          <span className="text-sm font-bold text-gray-200">
                            {tech.name}
                          </span>
                        </span>
                      </td>
                      <td className="hidden px-3 text-sm text-gray-300 md:table-cell lg:px-4">
                        {tech.email}
                      </td>
                      <td className="px-3 lg:px-4">
                        <span className="flex flex-wrap gap-1.5">
                          {uniqueTimes.slice(0, 3).map((time) => (
                            <TimePill key={time} time={time} selected={false} />
                          ))}
                          {uniqueTimes.length > 3 ? (
                            <TimePill
                              time={`+${uniqueTimes.length - 3}`}
                              selected={false}
                            />
                          ) : null}
                        </span>
                      </td>
                      <td className="px-3 lg:px-4">
                        <EditLink href={`/admin/tecnicos/${tech.id}/editar`} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}
