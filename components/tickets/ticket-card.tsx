import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/status-badge";
import { CheckIcon, ClockIcon, PencilIcon } from "@/components/tickets/ticket-icons";
import type { Ticket } from "@/lib/mock-data";

type TicketCardProps = {
  ticket: Ticket;
  /** Show only the status icon (default) or the full badge */
  iconOnly?: boolean;
};

const actionBase =
  "inline-flex h-7 items-center justify-center gap-1.5 rounded-[5px] text-xs font-bold transition-colors";

export function TicketCard({ ticket, iconOnly = true }: TicketCardProps) {
  const detailHref = `/tecnico/chamados/${ticket.id}`;

  return (
    <article className="relative flex w-full flex-col gap-4 rounded-[10px] border border-gray-500 bg-gray-600 p-5">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-bold text-gray-400">{ticket.id}</span>
        <div className="flex shrink-0 items-center gap-1">
          <Link
            href={detailHref}
            aria-label={`Editar chamado ${ticket.id}`}
            className={`${actionBase} w-7 bg-gray-500 text-gray-200 hover:bg-gray-400/40`}
          >
            <PencilIcon size={14} />
          </Link>
          {ticket.status === "open" ? (
            <Link
              href={detailHref}
              className={`${actionBase} bg-gray-200 px-3 text-gray-600 hover:bg-gray-300`}
            >
              <ClockIcon size={14} />
              Iniciar
            </Link>
          ) : null}
          {ticket.status === "progress" ? (
            <Link
              href={detailHref}
              className={`${actionBase} bg-gray-200 px-3 text-gray-600 hover:bg-gray-300`}
            >
              <CheckIcon size={14} />
              Encerrar
            </Link>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-bold text-gray-200">{ticket.title}</h3>
        <p className="text-xs text-gray-300">{ticket.service}</p>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-300">
        <span>{ticket.updatedAt}</span>
        <span className="font-bold text-gray-200">{ticket.value}</span>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-gray-500 pt-4">
        <div className="flex min-w-0 items-center gap-2">
          <Avatar initials={ticket.client.initials} size="sm" />
          <span className="truncate text-xs text-gray-200">{ticket.client.name}</span>
        </div>
        <StatusBadge status={ticket.status} iconOnly={iconOnly} />
      </div>
    </article>
  );
}
