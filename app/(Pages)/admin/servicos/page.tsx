import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { EditLink } from "@/components/ui/icon-link";
import { services } from "@/lib/mock-data";

const th = "px-4 py-3 text-left text-xs font-bold text-gray-400";

export default function AdminServicosPage() {
  return (
    <AppShell role="ADMIN" activeHref="/admin/servicos">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-blue-dark">Serviços</h1>
          <Button href="/admin/servicos/novo">+ Novo</Button>
        </div>
        <div className="overflow-x-auto rounded-[10px] border border-gray-500">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-500">
                <th className={th}>Nome</th>
                <th className={th}>Valor</th>
                <th className={`${th} w-16`}>
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="h-16 border-b border-gray-500 last:border-b-0">
                  <td className="px-4">
                    <span
                      className={`text-sm font-bold ${service.active ? "text-gray-200" : "text-gray-400"}`}
                    >
                      {service.name}
                    </span>
                    {!service.active ? (
                      <span className="ml-2 text-xs text-gray-400">(inativo)</span>
                    ) : null}
                  </td>
                  <td className="px-4 text-sm text-gray-200">{service.value}</td>
                  <td className="px-4">
                    <EditLink href={`/admin/servicos/${service.id}/editar`} />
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
