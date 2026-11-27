import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { EditLink } from "@/components/ui/icon-link";
import { TimePill } from "@/components/ui/time-pill";
import { technicians } from "@/lib/mock-data";

const th = "px-4 py-3 text-left text-xs font-bold text-gray-400";

export default function AdminTecnicosPage() {
  return (
    <AppShell role="ADMIN" activeHref="/admin/tecnicos">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-blue-dark">Técnicos</h1>
          <Button href="/admin/tecnicos/novo">+ Novo</Button>
        </div>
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
              {technicians.map((tech) => (
                <tr key={tech.id} className="h-16 border-b border-gray-500 last:border-b-0">
                  <td className="px-3 lg:px-4">
                    <span className="flex items-center gap-3">
                      <Avatar initials={tech.initials} size="md" />
                      <span className="text-sm font-bold text-gray-200">{tech.name}</span>
                    </span>
                  </td>
                  <td className="hidden px-3 text-sm text-gray-300 md:table-cell lg:px-4">
                    {tech.email}
                  </td>
                  <td className="px-3 lg:px-4">
                    <span className="flex flex-wrap gap-1.5">
                      {tech.availability.slice(0, 3).map((time) => (
                        <TimePill key={time} time={time} selected={false} />
                      ))}
                      {tech.availability.length > 3 ? (
                        <TimePill time={`+${tech.availability.length - 3}`} selected={false} />
                      ) : null}
                    </span>
                  </td>
                  <td className="px-3 lg:px-4">
                    <EditLink href={`/admin/tecnicos/${tech.id}/editar`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
