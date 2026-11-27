"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseIcon } from "@/components/tickets/ticket-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Service } from "@/lib/mock-data";
import {
  additionalServiceSchema,
  type AdditionalServiceInput,
} from "@/lib/validations/ticket";

type AdditionalServiceFormProps = {
  detailHref: string;
  services: Service[];
  defaultServiceId?: string;
  defaultValue?: string;
};

export function AdditionalServiceForm({
  detailHref,
  services,
  defaultServiceId,
  defaultValue = "R$ 250,00",
}: AdditionalServiceFormProps) {
  const router = useRouter();
  const activeServices = services.filter((s) => s.active);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdditionalServiceInput>({
    resolver: zodResolver(additionalServiceSchema),
    defaultValues: {
      serviceId: defaultServiceId ?? activeServices[0]?.id ?? "",
      value: defaultValue,
    },
  });

  function onSubmit(_data: AdditionalServiceInput) {
    router.push(detailHref);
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
        className="flex w-full max-w-[440px] flex-col rounded-[10px] bg-white"
      >
        <header className="flex items-center justify-between border-b border-gray-500 px-7 py-5">
          <h2 id="servico-adicional-title" className="text-md font-bold text-gray-200">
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
                {s.name}
              </option>
            ))}
          </Select>
          <Input
            label="Valor"
            error={errors.value?.message}
            {...register("value")}
          />
        </div>

        <footer className="border-t border-gray-500 px-7 py-5">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            Confirmar
          </Button>
        </footer>
      </form>
    </div>
  );
}
