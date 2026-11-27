"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  function onSubmit(_data: LoginInput) {
    router.push("/admin/chamados");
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
            <h1 className="text-lg font-bold text-gray-200">Acesse o portal</h1>
            <p className="text-xs text-gray-300">
              Entre usando seu e-mail e senha cadastrados
            </p>
          </div>
          <div className="flex flex-col gap-4">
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
              autoComplete="current-password"
              error={errors.password?.message}
              {...register("password")}
            />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            Entrar
          </Button>
        </form>

        <div className="flex w-full flex-col gap-6 rounded-[10px] border border-gray-500 p-7">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-md font-bold text-gray-200">Ainda não tem uma conta?</h2>
            <p className="text-xs text-gray-300">Cadastre agora mesmo</p>
          </div>
          <Button href="/cadastro" variant="secondary" className="w-full">
            Criar conta
          </Button>
        </div>
      </div>
    </AuthShell>
  );
}
