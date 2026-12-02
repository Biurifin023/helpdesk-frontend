"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormCard } from "@/components/admin/form-card";
import { Input } from "@/components/ui/input";
import { createService, updateService } from "@/lib/api/services";
import { parseBRL } from "@/lib/format";
import type { Service } from "@/lib/types";
import { serviceSchema, type ServiceInput } from "@/lib/validations/admin";

export function ServiceForm({
  title,
  service,
}: {
  title: string;
  service?: Service;
}) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServiceInput>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: service?.name ?? "",
      value: service?.value ?? "",
    },
  });

  async function onSubmit(data: ServiceInput) {
    setFormError(null);
    try {
      const price = parseBRL(data.value);
      if (service) {
        await updateService(service.id, { name: data.name, price });
      } else {
        await createService({ name: data.name, price, active: true });
      }
      router.push("/admin/servicos");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao salvar serviço");
    }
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
      {formError ? <p className="text-xs text-feedback-danger">{formError}</p> : null}
      {isSubmitting ? (
        <p className="text-xs text-gray-400">Salvando...</p>
      ) : null}
    </FormCard>
  );
}
