import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { CloseIcon } from "@/components/tickets/ticket-icons";
import { TicketDetail } from "@/components/tickets/ticket-detail";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { services, tickets } from "@/lib/mock-data";

export default async function TecnicoServicoAdicionalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) notFound();

  const detailHref = `/tecnico/chamados/${ticket.id}`;

  return (
    <AppShell role="TÉCNICO" activeHref="/tecnico/chamados">
      <TicketDetail ticket={ticket} role="tecnico" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="servico-adicional-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-gray-100/60 p-4"
      >
        <div className="flex w-full max-w-[440px] flex-col rounded-[10px] bg-white">
          <header className="flex items-center justify-between border-b border-gray-500 px-7 py-5">
            <h2 id="servico-adicional-title" className="text-md font-bold text-gray-200">
              Serviço adicional
            </h2>
            <Link
              href={detailHref}
              aria-label="Fechar"
              className="text-gray-300 hover:text-gray-200"
            >
              <CloseIcon size={20} />
            </Link>
          </header>

          <div className="flex flex-col gap-5 px-7 py-6">
            <Select label="Serviço" defaultValue="s4">
              {services
                .filter((s) => s.active)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
            </Select>
            <Input label="Valor" defaultValue="R$ 250,00" />
          </div>

          <footer className="border-t border-gray-500 px-7 py-5">
            <Button href={detailHref} className="w-full">
              Confirmar
            </Button>
          </footer>
        </div>
      </div>
    </AppShell>
  );
}
