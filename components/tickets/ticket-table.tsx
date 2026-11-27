import { Avatar } from "@/components/ui/avatar";
import { EditLink, ViewLink } from "@/components/ui/icon-link";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Ticket } from "@/lib/mock-data";

type TicketTableProps = {
  tickets: Ticket[];
  mode: "admin" | "cliente";
  detailHref: (ticket: Ticket) => string;
};

const th = "px-3 py-3 text-left text-xs font-bold text-gray-400 lg:px-4";
const td = "px-3 text-xs text-gray-200 lg:px-4";

function Person({ name, initials }: { name: string; initials: string }) {
  return (
    <span className="flex items-center gap-2">
      <Avatar initials={initials} size="sm" />
      <span className="text-xs text-gray-200">{name}</span>
    </span>
  );
}

function UpdatedAt({ value }: { value: string }) {
  const [date, time] = value.split(" ");
  return (
    <>
      <span className="flex flex-col leading-tight lg:hidden">
        <span>{date}</span>
        {time ? <span className="text-gray-300">{time}</span> : null}
      </span>
      <span className="hidden lg:inline">{value}</span>
    </>
  );
}

export function TicketTable({ tickets, mode, detailHref }: TicketTableProps) {
  const isAdmin = mode === "admin";

  return (
    <div className="overflow-x-auto rounded-[10px] border border-gray-500">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-gray-500">
            <th className={th}>
              <span className="lg:hidden">Atualiz...</span>
              <span className="hidden lg:inline">Atualizado em</span>
            </th>
            <th className={`${th} hidden lg:table-cell`}>Id</th>
            {isAdmin ? (
              <th className={th}>Título e Serviço</th>
            ) : (
              <>
                <th className={th}>Título</th>
                <th className={`${th} hidden lg:table-cell`}>Serviço</th>
              </>
            )}
            <th className={`${th} hidden lg:table-cell`}>Valor total</th>
            {isAdmin ? <th className={`${th} hidden lg:table-cell`}>Cliente</th> : null}
            <th className={`${th} hidden lg:table-cell`}>Técnico</th>
            <th className={th}>Status</th>
            <th className={`${th} w-12 lg:w-16`}>
              <span className="sr-only">Ações</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="h-16 border-b border-gray-500 last:border-b-0">
              <td className={td}>
                <UpdatedAt value={ticket.updatedAt} />
              </td>
              <td className={`${td} hidden font-bold lg:table-cell`}>{ticket.id}</td>
              {isAdmin ? (
                <td className={td}>
                  <span className="flex flex-col">
                    <span className="text-xs font-bold text-gray-200">{ticket.title}</span>
                    <span className="text-xs text-gray-300">{ticket.service}</span>
                  </span>
                </td>
              ) : (
                <>
                  <td className={`${td} font-bold`}>{ticket.title}</td>
                  <td className={`${td} hidden lg:table-cell`}>{ticket.service}</td>
                </>
              )}
              <td className={`${td} hidden lg:table-cell`}>{ticket.value}</td>
              {isAdmin ? (
                <td className={`${td} hidden lg:table-cell`}>
                  <Person name={ticket.client.name} initials={ticket.client.initials} />
                </td>
              ) : null}
              <td className={`${td} hidden lg:table-cell`}>
                <Person name={ticket.technician.name} initials={ticket.technician.initials} />
              </td>
              <td className={td}>
                <span className="lg:hidden">
                  <StatusBadge status={ticket.status} iconOnly />
                </span>
                <span className="hidden lg:inline-flex">
                  <StatusBadge status={ticket.status} />
                </span>
              </td>
              <td className="px-3 lg:px-4">
                {isAdmin ? (
                  <EditLink href={detailHref(ticket)} />
                ) : (
                  <ViewLink href={detailHref(ticket)} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
