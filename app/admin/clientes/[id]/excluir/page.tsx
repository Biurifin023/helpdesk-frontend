import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientList } from "@/components/admin/client-list";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { clients } from "@/lib/mock-data";

export default async function ExcluirClientePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = clients.find((c) => c.id === id);
  if (!client) notFound();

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
          <div className="flex items-start justify-between gap-4">
            <h2 id="excluir-titulo" className="text-md font-bold text-gray-200">
              Excluir cliente
            </h2>
            <Link href="/admin/clientes" aria-label="Fechar" className="text-gray-400 hover:text-gray-200">
              ✕
            </Link>
          </div>
          <div className="flex flex-col gap-3 text-sm text-gray-200">
            <p>
              Deseja realmente excluir <strong>{client.name}</strong>?
            </p>
            <p className="text-gray-300">
              Os chamados deste cliente também serão excluídos e esta ação não poderá ser desfeita.
            </p>
          </div>
          <div className="flex gap-2">
            <Button href="/admin/clientes" variant="secondary" className="flex-1">
              Cancelar
            </Button>
            <Button href="/admin/clientes" className="flex-1">
              Sim, excluir
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
