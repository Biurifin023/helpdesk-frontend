"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/mock-data";
import {
  createTicketSchema,
  type CreateTicketInput,
} from "@/lib/validations/ticket";

const card =
  "flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-gray-600 p-5 lg:p-6";

const activeServices = services.filter((s) => s.active);

export default function ClienteNovoChamadoPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreateTicketInput>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      title: "",
      description: "",
      service: activeServices[0]?.name ?? "",
    },
  });

  const selectedService = useWatch({ control, name: "service" });
  const serviceMeta = activeServices.find((s) => s.name === selectedService);

  function onSubmit(_data: CreateTicketInput) {
    router.push("/cliente/chamados");
  }

  return (
    <AppShell role="CLIENTE" activeHref="/cliente/chamados/novo">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mx-auto flex w-full max-w-250 flex-col gap-6"
      >
        <h1 className="text-xl font-bold text-blue-dark">Novo chamado</h1>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_340px]">
          <section className={card}>
            <div className="flex flex-col gap-1">
              <h2 className="text-md font-bold text-gray-200">Informações</h2>
              <p className="text-xs text-gray-300">
                Configure os dados do chamado para que possamos atender você.
              </p>
            </div>
            <Input
              label="Título"
              placeholder="Resuma o problema"
              error={errors.title?.message}
              {...register("title")}
            />
            <Textarea
              label="Descrição"
              placeholder="Descreva o que está acontecendo"
              error={errors.description?.message}
              {...register("description")}
            />
            <Select
              label="Categoria de Serviço"
              error={errors.service?.message}
              {...register("service")}
            >
              {activeServices.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </Select>
          </section>

          <aside className={`${card} self-start`}>
            <h2 className="text-md font-bold text-gray-200">Resumo</h2>

            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-gray-400">Categoria de serviço</span>
              <span className="text-sm text-gray-200">
                {selectedService || "Selecione um serviço"}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-gray-400">Custo inicial</span>
              <span className="text-lg font-bold text-gray-200">
                {serviceMeta?.value ?? "—"}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-gray-300">
              O chamado será atribuído automaticamente a um técnico disponível.
            </p>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              Criar chamado
            </Button>
          </aside>
        </div>
      </form>
    </AppShell>
  );
}
