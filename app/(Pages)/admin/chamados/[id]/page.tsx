import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { TimePill } from "@/components/ui/time-pill";
import { formatBRL, parseBRL } from "@/lib/format";
import { ticketExtras, tickets } from "@/lib/mock-data";

export default async function AdminChamadoDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) notFound();

  const base = parseBRL(ticket.value);
  const extrasTotal = ticketExtras.reduce((sum, e) => sum + parseBRL(e.value), 0);
  const total = base + extrasTotal;

  return (
    <AppShell role="ADMIN" activeHref="/admin/chamados">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <Link href="/admin/chamados" className="text-xs font-bold text-gray-300 hover:text-gray-200">
            ← Voltar
          </Link>
          <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
            <h1 className="text-xl font-bold text-blue-dark">Chamado detalhado</h1>
            <div className="grid grid-cols-2 gap-2 lg:flex">
              <Button variant="secondary" className="w-full lg:w-auto">
                Em atendimento
              </Button>
              <Button variant="primary" className="w-full lg:w-auto">
                Encerrado
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <section className="flex flex-col gap-5 rounded-[10px] border border-gray-500 p-5 lg:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-gray-300">{ticket.id}</span>
                <h2 className="text-md font-bold text-gray-200">{ticket.title}</h2>
              </div>
              <StatusBadge status={ticket.status} />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-xs font-bold text-gray-400">Descrição</h3>
              <p className="text-sm text-gray-200">{ticket.description}</p>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-xs font-bold text-gray-400">Categoria</h3>
              <p className="text-sm text-gray-200">{ticket.service}</p>
            </div>

            <div className="flex gap-10">
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-gray-400">Criado em</h3>
                <p className="text-sm text-gray-200">{ticket.createdAt}</p>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-bold text-gray-400">Atualizado em</h3>
                <p className="text-sm text-gray-200">{ticket.updatedAt}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-bold text-gray-400">Cliente</h3>
              <div className="flex items-center gap-2">
                <Avatar initials={ticket.client.initials} size="md" />
                <span className="text-sm text-gray-200">{ticket.client.name}</span>
              </div>
            </div>
          </section>

          <aside className="flex flex-col gap-5 rounded-[10px] border border-gray-500 p-6">
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold text-gray-400">Técnico responsável</h3>
              <div className="flex items-center gap-3">
                <Avatar initials={ticket.technician.initials} size="lg" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-200">{ticket.technician.name}</span>
                  <span className="text-xs text-gray-300">{ticket.technician.email}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ticket.technician.availability.map((time) => (
                  <TimePill key={time} time={time} selected={false} />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-gray-500 pt-5">
              <h3 className="text-xs font-bold text-gray-400">Valores</h3>
              <div className="flex justify-between text-xs text-gray-200">
                <span>Preço base</span>
                <span>{ticket.value}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-gray-400">Adicionais</span>
                {ticketExtras.map((extra) => (
                  <div key={extra.name} className="flex justify-between text-xs text-gray-200">
                    <span>{extra.name}</span>
                    <span>{extra.value}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between border-t border-gray-500 pt-3 text-sm font-bold text-gray-200">
                <span>Total</span>
                <span>{formatBRL(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
