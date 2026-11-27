import { FormCard } from "@/components/admin/form-card";
import { Input } from "@/components/ui/input";
import type { Client } from "@/lib/mock-data";

export function ClientForm({ client }: { client: Client }) {
  return (
    <FormCard
      title="Editar cliente"
      subtitle="Atualize os dados do cliente"
      backHref="/admin/clientes"
    >
      <Input label="Nome" defaultValue={client.name} />
      <Input label="E-mail" type="email" defaultValue={client.email} />
    </FormCard>
  );
}
