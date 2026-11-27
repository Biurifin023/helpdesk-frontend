"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
  });

  function onSubmit(_data: ChangePasswordInput) {
    router.push(`${base}/perfil`);
  }

  return (
    <AppShell role={isTech ? "TÉCNICO" : "CLIENTE"} activeHref={`${base}/chamados`}>
      <div className="mx-auto flex w-full max-w-[480px] flex-col gap-6">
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
            placeholder="Digite sua nova senha"
            autoComplete="new-password"
            hint="Mínimo de 6 dígitos"
            error={errors.newPassword?.message}
            {...register("newPassword")}
          />
          <Input
            label="Confirmar nova senha"
            type="password"
            placeholder="Repita a nova senha"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
          <div className="flex gap-2 pt-2">
            <Button href={`${base}/perfil`} variant="secondary" className="flex-1">
              Cancelar
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              Salvar
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
