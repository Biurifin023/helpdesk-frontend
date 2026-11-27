import { ClientList } from "@/components/admin/client-list";
import { AppShell } from "@/components/layout/app-shell";

export default function AdminClientesPage() {
  return (
    <AppShell role="ADMIN" activeHref="/admin/clientes">
      <ClientList />
    </AppShell>
  );
}
