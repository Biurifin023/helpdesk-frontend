"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormCard } from "@/components/admin/form-card";
import { Input } from "@/components/ui/input";
import type { Service } from "@/lib/mock-data";
import { serviceSchema, type ServiceInput } from "@/lib/validations/admin";

export function ServiceForm({ title, service }: { title: string; service?: Service }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ServiceInput>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: service?.name ?? "",
      value: service?.value ?? "",
    },
  });

  function onSubmit(_data: ServiceInput) {
    router.push("/admin/servicos");
  }

  return (
    <FormCard
      title={title}
      subtitle="Informe o nome e o valor do serviço"
      backHref="/admin/servicos"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        label="Nome"
        placeholder="Nome do serviço"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="Valor"
        placeholder="R$ 0,00"
        error={errors.value?.message}
        {...register("value")}
      />
    </FormCard>
  );
}
