"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseIcon } from "@/components/tickets/ticket-icons";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { addTicketAdditionalService } from "@/lib/api/tickets";
import type { Service } from "@/lib/types";
import {
  additionalServiceSchema,
  type AdditionalServiceInput,
} from "@/lib/validations/ticket";

type AdditionalServiceFormProps = {
  ticketId: string;
  detailHref: string;
  services: Service[];
  defaultServiceId?: string;
};

export function AdditionalServiceForm({
  ticketId,
  detailHref,
  services,
  defaultServiceId,
}: AdditionalServiceFormProps) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const activeServices = services.filter((s) => s.active);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdditionalServiceInput>({
    resolver: zodResolver(additionalServiceSchema),
    defaultValues: {
      serviceId: defaultServiceId ?? activeServices[0]?.id ?? "",
    },
  });

  async function onSubmit(data: AdditionalServiceInput) {
    setFormError(null);
    try {
      await addTicketAdditionalService(ticketId, data.serviceId);
      router.push(detailHref);
      router.refresh();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Falha ao adicionar serviço",
      );
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="servico-adicional-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-100/60 p-4"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex w-full max-w-110 flex-col rounded-[10px] bg-white"
      >
        <header className="flex items-center justify-between border-b border-gray-500 px-7 py-5">
          <h2
            id="servico-adicional-title"
            className="text-md font-bold text-gray-200"
          >
            Serviço adicional
          </h2>
          <Link
            href={detailHref}
            aria-label="Fechar"
            className="text-gray-300 hover:text-gray-200"
          >
            <CloseIcon size={20} />
          </Link>
        </header>

        <div className="flex flex-col gap-5 px-7 py-6">
          <Select
            label="Serviço"
            error={errors.serviceId?.message}
            {...register("serviceId")}
          >
            {activeServices.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {s.value}
              </option>
            ))}
          </Select>
          {formError ? (
            <p className="text-xs text-feedback-danger">{formError}</p>
          ) : null}
        </div>

        <footer className="border-t border-gray-500 px-7 py-5">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Salvando..." : "Confirmar"}
          </Button>
        </footer>
      </form>
    </div>
  );
}
