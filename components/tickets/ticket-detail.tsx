"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  ArrowLeftIcon,
  CheckIcon,
  ClockIcon,
  PlusIcon,
} from "@/components/tickets/ticket-icons";
import { updateTicketStatus } from "@/lib/api/tickets";
import type { Ticket, TicketStatus } from "@/lib/types";

type TicketDetailProps = {
  ticket: Ticket;
  role: "tecnico" | "cliente" | "admin";
};

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-bold text-gray-400">{label}</span>
      <div className="text-sm text-gray-200">{children}</div>
    </div>
  );
}

function PersonRow({
  initials,
  name,
  email,
  src,
}: {
  initials: string;
  name: string;
  email: string;
  src?: string | null;
}) {
  return (
    <div className="flex items-center gap-2">
      <Avatar initials={initials} size="md" src={src} />
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm text-gray-200">{name}</span>
        <span className="truncate text-xs text-gray-400">{email}</span>
      </div>
    </div>
  );
}

export function TicketDetail({ ticket: initialTicket, role }: TicketDetailProps) {
  const router = useRouter();
  const [ticket, setTicket] = useState(initialTicket);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const base =
    role === "tecnico"
      ? "/tecnico/chamados"
      : role === "admin"
        ? "/admin/chamados"
        : "/cliente/chamados";
  const canManageStatus = role === "tecnico" || role === "admin";

  async function changeStatus(next: TicketStatus) {
    setBusy(true);
    setError(null);
    try {
      const updated = await updateTicketStatus(ticket.id, next);
      setTicket(updated);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha ao alterar status");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-250 flex-col gap-6">
      <Link
        href={base}
        className="inline-flex w-fit items-center gap-2 text-xs font-bold text-gray-300 hover:text-gray-200"
      >
        <ArrowLeftIcon size={14} />
        Voltar
      </Link>

      <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <h1 className="text-xl font-bold text-blue-dark">Chamado detalhado</h1>
        {canManageStatus ? (
          <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
            {ticket.status === "open" ? (
              <Button
                variant="secondary"
                className="w-full lg:w-auto"
                disabled={busy}
                onClick={() => void changeStatus("progress")}
              >
                <ClockIcon size={16} />
                Iniciar atendimento
              </Button>
            ) : null}
            {ticket.status === "progress" ? (
              <Button
                variant="secondary"
                className="w-full lg:w-auto"
                disabled={busy}
                onClick={() => void changeStatus("done")}
              >
                <CheckIcon size={16} />
                Encerrar chamado
              </Button>
            ) : null}
            {role === "admin" && ticket.status === "open" ? (
              <Button
                variant="secondary"
                className="w-full lg:w-auto"
                disabled={busy}
                onClick={() => void changeStatus("done")}
              >
                <CheckIcon size={16} />
                Encerrar chamado
              </Button>
            ) : null}
            {role === "admin" && ticket.status !== "open" ? (
              <Button
                variant="secondary"
                className="w-full lg:w-auto"
                disabled={busy}
                onClick={() => void changeStatus("open")}
              >
                Reabrir
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      {error ? <p className="text-sm text-feedback-danger">{error}</p> : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <section className="flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-gray-600 p-5 lg:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-gray-400">{ticket.id}</span>
            <StatusBadge status={ticket.status} />
          </div>

          <h2 className="text-lg font-bold text-gray-200">{ticket.title}</h2>

          <Field label="Descrição">
            <p className="leading-relaxed">{ticket.description}</p>
          </Field>

          <Field label="Categoria">{ticket.service}</Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Criado em">{ticket.createdAt}</Field>
            <Field label="Atualizado em">{ticket.updatedAt}</Field>
          </div>

          <Field label="Cliente">
            <PersonRow
              initials={ticket.client.initials}
              name={ticket.client.name}
              email={ticket.client.email}
              src={ticket.client.avatarUrl}
            />
          </Field>
        </section>

        <aside className="flex flex-col gap-4">
          <section className="flex flex-col gap-4 rounded-[10px] border border-gray-500 bg-gray-600 p-5 lg:p-6">
            <h2 className="text-sm font-bold text-gray-300">Técnico responsável</h2>
            <PersonRow
              initials={ticket.technician.initials}
              name={ticket.technician.name}
              email={ticket.technician.email}
              src={ticket.technician.avatarUrl}
            />
          </section>

          <section className="flex flex-col gap-4 rounded-[10px] border border-gray-500 bg-gray-600 p-5 lg:p-6">
            <h2 className="text-sm font-bold text-gray-300">Valores</h2>
            <Field label="Preço base">{ticket.baseValue}</Field>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400">Adicionais</span>
                {role === "tecnico" && ticket.status !== "done" ? (
                  <Link
                    href={`/tecnico/chamados/${ticket.id}/servico`}
                    aria-label="Adicionar serviço"
                    className="inline-flex size-6 items-center justify-center rounded-[5px] bg-gray-200 text-gray-600 hover:bg-gray-300"
                  >
                    <PlusIcon size={14} />
                  </Link>
                ) : null}
              </div>
              {ticket.extras.length === 0 ? (
                <span className="text-xs text-gray-400">Nenhum adicional</span>
              ) : (
                ticket.extras.map((extra) => (
                  <div
                    key={extra.id}
                    className="flex items-center justify-between text-xs text-gray-200"
                  >
                    <span>{extra.name}</span>
                    <span>{extra.value}</span>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-gray-500 pt-4">
              <span className="text-xs font-bold text-gray-400">Valor total</span>
              <span className="text-md font-bold text-gray-200">{ticket.value}</span>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
