"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormCard } from "@/components/admin/form-card";
import { Input } from "@/components/ui/input";
import type { Client } from "@/lib/mock-data";
import { clientSchema, type ClientInput } from "@/lib/validations/admin";

export function ClientForm({ client }: { client: Client }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientInput>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      name: client.name,
      email: client.email,
    },
  });

  function onSubmit(_data: ClientInput) {
    router.push("/admin/clientes");
  }

  return (
    <FormCard
      title="Editar cliente"
      subtitle="Atualize os dados do cliente"
      backHref="/admin/clientes"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        label="Nome"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="E-mail"
        type="email"
        error={errors.email?.message}
        {...register("email")}
      />
    </FormCard>
  );
}
