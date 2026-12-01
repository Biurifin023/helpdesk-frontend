"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { homeByRole, registerRequest, saveSession } from "@/lib/auth";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";

export default function CadastroPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterInput) {
    setFormError(null);

    try {
      const result = await registerRequest(data);
      saveSession(result.token, result.user);
      router.push(homeByRole(result.user.role));
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Falha ao cadastrar",
      );
    }
  }

  return (
    <AuthShell>
      <div className="flex w-full flex-col gap-3">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex w-full flex-col gap-10 rounded-[10px] border border-gray-500 p-7"
        >
          <div className="flex flex-col gap-0.5">
            <h1 className="text-lg font-bold text-gray-200">Crie sua conta</h1>
            <p className="text-xs text-gray-300">
              Informe seu nome, e-mail e senha
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <Input
              label="Nome"
              type="text"
              placeholder="Digite o nome completo"
              autoComplete="name"
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="E-mail"
              type="email"
              placeholder="exemplo@mail.com"
              autoComplete="email"
              error={errors.email?.message}
              {...register("email")}
            />
            <Input
              label="Senha"
              type="password"
              placeholder="Digite sua senha"
              autoComplete="new-password"
              hint="Mínimo de 6 dígitos"
              error={errors.password?.message}
              {...register("password")}
            />
            {formError ? (
              <p className="text-xs text-feedback-danger">{formError}</p>
            ) : null}
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Cadastrando..." : "Cadastrar"}
          </Button>
        </form>

        <div className="flex w-full flex-col gap-6 rounded-[10px] border border-gray-500 p-7">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-md font-bold text-gray-200">Já tem uma conta?</h2>
            <p className="text-xs text-gray-300">Entre agora mesmo</p>
          </div>
          <Button href="/login" variant="secondary" className="w-full">
            Acessar conta
          </Button>
        </div>
      </div>
    </AuthShell>
  );
}
