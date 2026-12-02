"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { listServices } from "@/lib/api/services";
import { createTicket } from "@/lib/api/tickets";
import { listTechnicians } from "@/lib/api/users";
import type { Service, Technician } from "@/lib/types";
import {
  createTicketSchema,
  type CreateTicketInput,
} from "@/lib/validations/ticket";

const card =
  "flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-gray-600 p-5 lg:p-6";

export default function ClienteNovoChamadoPage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [bootLoading, setBootLoading] = useState(true);
  const [bootError, setBootError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateTicketInput>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      title: "",
      description: "",
      serviceId: "",
      technicianId: "",
    },
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setBootLoading(true);
      setBootError(null);
      try {
        const [servicesData, techniciansData] = await Promise.all([
          listServices(),
          listTechnicians(),
        ]);
        if (cancelled) return;

        const activeServices = servicesData.filter((s) => s.active);
        setServices(activeServices);
        setTechnicians(techniciansData);
        reset({
          title: "",
          description: "",
          serviceId: activeServices[0]?.id ?? "",
          technicianId: techniciansData[0]?.id ?? "",
        });
      } catch (err) {
        if (!cancelled) {
          setBootError(
            err instanceof Error ? err.message : "Erro ao carregar formulário",
          );
        }
      } finally {
        if (!cancelled) setBootLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [reset]);

  const selectedServiceId = useWatch({ control, name: "serviceId" });
  const serviceMeta = services.find((s) => s.id === selectedServiceId);

  async function onSubmit(data: CreateTicketInput) {
    setFormError(null);
    try {
      await createTicket(data);
      router.push("/cliente/chamados");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao criar chamado");
    }
  }

  return (
    <AppShell role="CLIENTE" activeHref="/cliente/chamados/novo">
      {bootLoading ? <LoadingState label="Carregando serviços..." /> : null}
      {bootError ? <ErrorState message={bootError} /> : null}

      {!bootLoading && !bootError ? (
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
                error={errors.serviceId?.message}
                {...register("serviceId")}
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </Select>
              <Select
                label="Técnico"
                error={errors.technicianId?.message}
                {...register("technicianId")}
              >
                {technicians.map((tech) => (
                  <option key={tech.id} value={tech.id}>
                    {tech.name}
                  </option>
                ))}
              </Select>
              {formError ? (
                <p className="text-xs text-feedback-danger">{formError}</p>
              ) : null}
            </section>

            <aside className={`${card} self-start`}>
              <h2 className="text-md font-bold text-gray-200">Resumo</h2>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-gray-400">
                  Categoria de serviço
                </span>
                <span className="text-sm text-gray-200">
                  {serviceMeta?.name || "Selecione um serviço"}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-gray-400">Custo inicial</span>
                <span className="text-lg font-bold text-gray-200">
                  {serviceMeta?.value ?? "—"}
                </span>
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Criando..." : "Criar chamado"}
              </Button>
            </aside>
          </div>
        </form>
      ) : null}
    </AppShell>
  );
}
