"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/http";
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from "@/lib/validations/password";

type PasswordPageProps = {
  role: "tecnico" | "cliente";
};

export function PasswordPage({ role }: PasswordPageProps) {
  const router = useRouter();
  const isTech = role === "tecnico";
  const base = isTech ? "/tecnico" : "/cliente";
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
  });

  async function onSubmit(data: ChangePasswordInput) {
    setFormError(null);
    setSuccess(null);

    if (!isTech) {
      setFormError(
        "Cliente ainda não possui endpoint próprio para alterar senha. Peça ao administrador.",
      );
      return;
    }

    try {
      await apiFetch<{ message: string }>("/auth/password", {
        method: "PATCH",
        body: JSON.stringify({
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        }),
      });
      setSuccess("Senha alterada com sucesso");
      reset();
      setTimeout(() => router.push(`${base}/perfil`), 800);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao alterar senha");
    }
  }

  return (
    <AppShell role={isTech ? "TÉCNICO" : "CLIENTE"} activeHref={`${base}/chamados`}>
      <div className="mx-auto flex w-full max-w-120 flex-col gap-6">
        <h1 className="text-xl font-bold text-blue-dark">Alterar senha</h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-white p-6"
        >
          <Input
            label="Senha atual"
            type="password"
            placeholder="Digite sua senha atual"
            autoComplete="current-password"
            error={errors.currentPassword?.message}
            {...register("currentPassword")}
          />
          <Input
            label="Nova senha"
            type="password"
            placeholder="Digite a nova senha"
            autoComplete="new-password"
            error={errors.newPassword?.message}
            {...register("newPassword")}
          />
          <Input
            label="Confirmar nova senha"
            type="password"
            placeholder="Confirme a nova senha"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
          {formError ? (
            <p className="text-xs text-feedback-danger">{formError}</p>
          ) : null}
          {success ? <p className="text-xs text-feedback-done">{success}</p> : null}
          <div className="flex gap-2">
            <Button href={`${base}/perfil`} variant="secondary" className="flex-1">
              Cancelar
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? "Salvando..." : "Salvar"}
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
