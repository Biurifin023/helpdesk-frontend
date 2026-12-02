"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ClientList } from "@/components/admin/client-list";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import {
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { deleteClient, getClient } from "@/lib/api/users";
import type { Client } from "@/lib/types";

export default function ExcluirClientePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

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

  async function confirmDelete() {
    setBusy(true);
    setError(null);
    try {
      await deleteClient(id);
      router.push("/admin/clientes");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao excluir cliente");
      setBusy(false);
    }
  }

  return (
    <AppShell role="ADMIN" activeHref="/admin/clientes">
      <ClientList />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="excluir-titulo"
        className="fixed inset-0 z-50 flex items-center justify-center bg-gray-100/60 p-4"
      >
        <div className="flex w-full max-w-[440px] flex-col gap-6 rounded-[10px] bg-gray-600 p-7">
          {loading ? <LoadingState /> : null}
          {error ? <ErrorState message={error} /> : null}
          {client ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <h2 id="excluir-titulo" className="text-md font-bold text-gray-200">
                  Excluir cliente
                </h2>
                <Link
                  href="/admin/clientes"
                  aria-label="Fechar"
                  className="text-gray-400 hover:text-gray-200"
                >
                  ✕
                </Link>
              </div>
              <div className="flex flex-col gap-3 text-sm text-gray-200">
                <p>
                  Deseja realmente excluir <strong>{client.name}</strong>?
                </p>
                <p className="text-gray-300">
                  Os chamados deste cliente também serão excluídos e esta ação
                  não poderá ser desfeita.
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  href="/admin/clientes"
                  variant="secondary"
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1"
                  disabled={busy}
                  onClick={() => void confirmDelete()}
                >
                  {busy ? "Excluindo..." : "Sim, excluir"}
                </Button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </AppShell>
  );
}
