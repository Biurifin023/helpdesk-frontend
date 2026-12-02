"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormCard } from "@/components/admin/form-card";
import { Input } from "@/components/ui/input";
import { TimePill } from "@/components/ui/time-pill";
import {
  createTechnician,
  updateTechnician,
  updateTechnicianAvailability,
  updateTechnicianPassword,
} from "@/lib/api/users";
import type { Technician } from "@/lib/types";
import {
  createTechnicianSchema,
  updateTechnicianSchema,
  type CreateTechnicianInput,
  type UpdateTechnicianInput,
} from "@/lib/validations/admin";

const slots = [
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
];

type TechnicianFormValues = CreateTechnicianInput | UpdateTechnicianInput;

export function TechnicianForm({
  title,
  technician,
}: {
  title: string;
  technician?: Technician;
}) {
  const router = useRouter();
  const isEdit = Boolean(technician);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TechnicianFormValues>({
    resolver: zodResolver(isEdit ? updateTechnicianSchema : createTechnicianSchema),
    defaultValues: {
      name: technician?.name ?? "",
      email: technician?.email ?? "",
      password: "",
      availability: [...new Set(technician?.availability ?? [])],
    },
  });

  async function onSubmit(data: TechnicianFormValues) {
    setFormError(null);
    try {
      if (isEdit && technician) {
        await updateTechnician(technician.id, {
          name: data.name,
          email: data.email,
        });
        if (data.password) {
          await updateTechnicianPassword(technician.id, data.password);
        }
        await updateTechnicianAvailability(technician.id, data.availability);
      } else {
        const created = await createTechnician({
          name: data.name,
          email: data.email,
          password: data.password || "",
        });
        await updateTechnicianAvailability(created.id, data.availability);
      }
      router.push("/admin/tecnicos");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao salvar técnico");
    }
  }

  return (
    <FormCard
      title={title}
      subtitle="Defina os dados do técnico e seus horários de atendimento"
      backHref="/admin/tecnicos"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        label="Nome"
        placeholder="Nome completo"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="E-mail"
        type="email"
        placeholder="exemplo@mail.com"
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label="Senha"
        type="password"
        placeholder={
          isEdit ? "Deixe em branco para manter" : "Defina a senha de acesso"
        }
        hint="Mínimo de 6 dígitos"
        error={errors.password?.message}
        {...register("password")}
      />
      <Controller
        name="availability"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-2">
            <span className="text-xxs font-bold uppercase tracking-[0.6px] text-gray-300">
              Horários de atendimento
            </span>
            <div className="flex flex-wrap gap-2">
              {slots.map((time) => {
                const selected = field.value.includes(time);
                return (
                  <TimePill
                    key={time}
                    time={time}
                    selected={selected}
                    onClick={() => {
                      field.onChange(
                        selected
                          ? field.value.filter((item) => item !== time)
                          : [...field.value, time],
                      );
                    }}
                  />
                );
              })}
            </div>
            {errors.availability?.message ? (
              <p className="text-xs text-feedback-danger">
                {errors.availability.message}
              </p>
            ) : null}
          </div>
        )}
      />
      {formError ? <p className="text-xs text-feedback-danger">{formError}</p> : null}
      {isSubmitting ? (
        <p className="text-xs text-gray-400">Salvando...</p>
      ) : null}
    </FormCard>
  );
}
