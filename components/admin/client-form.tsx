"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormCard } from "@/components/admin/form-card";
import { Input } from "@/components/ui/input";
import { updateClient } from "@/lib/api/users";
import type { Client } from "@/lib/types";
import { clientSchema, type ClientInput } from "@/lib/validations/admin";

export function ClientForm({ client }: { client: Client }) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ClientInput>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      name: client.name,
      email: client.email,
    },
  });

  async function onSubmit(data: ClientInput) {
    setFormError(null);
    try {
      await updateClient(client.id, data);
      router.push("/admin/clientes");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao atualizar cliente");
    }
  }

  return (
    <FormCard
      title="Editar cliente"
      subtitle="Atualize os dados do cliente"
      backHref="/admin/clientes"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input label="Nome" error={errors.name?.message} {...register("name")} />
      <Input
        label="E-mail"
        type="email"
        error={errors.email?.message}
        {...register("email")}
      />
      {formError ? <p className="text-xs text-feedback-danger">{formError}</p> : null}
      {isSubmitting ? (
        <p className="text-xs text-gray-400">Salvando...</p>
      ) : null}
    </FormCard>
  );
}
