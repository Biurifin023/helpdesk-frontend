import { FormCard } from "@/components/admin/form-card";
import { Input } from "@/components/ui/input";
import type { Service } from "@/lib/mock-data";

export function ServiceForm({ title, service }: { title: string; service?: Service }) {
  return (
    <FormCard
      title={title}
      subtitle="Informe o nome e o valor do serviço"
      backHref="/admin/servicos"
    >
      <Input label="Nome" placeholder="Nome do serviço" defaultValue={service?.name} />
      <Input label="Valor" placeholder="R$ 0,00" defaultValue={service?.value} />
    </FormCard>
  );
}
