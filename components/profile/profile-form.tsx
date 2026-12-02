"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ErrorState,
  LoadingState,
} from "@/components/ui/async-state";
import { getStoredUser, type AuthUser } from "@/lib/auth";
import { initialsFromName } from "@/lib/roles";
import { profileSchema, type ProfileInput } from "@/lib/validations/profile";

type ProfilePageProps = {
  role: "tecnico" | "cliente";
};

const card =
  "flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-white p-6";

export function ProfilePage({ role }: ProfilePageProps) {
  const isTech = role === "tecnico";
  const base = isTech ? "/tecnico" : "/cliente";
  const [user, setUser] = useState<AuthUser | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "" },
  });

  useEffect(() => {
    const stored = getStoredUser();
    setUser(stored);
    if (stored) {
      reset({ name: stored.name, email: stored.email });
    }
  }, [reset]);

  if (!user) {
    return (
      <AppShell role={isTech ? "TÉCNICO" : "CLIENTE"} activeHref={`${base}/chamados`}>
        <LoadingState label="Carregando perfil..." />
      </AppShell>
    );
  }

  return (
    <AppShell role={isTech ? "TÉCNICO" : "CLIENTE"} activeHref={`${base}/chamados`}>
      <div className="mx-auto flex w-full max-w-250 flex-col gap-6">
        <h1 className="text-xl font-bold text-blue-dark">Perfil</h1>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <form
            onSubmit={handleSubmit(() => undefined)}
            noValidate
            className={card}
          >
            <h2 className="text-md font-bold text-gray-200">Dados pessoais</h2>
            <div className="flex items-center gap-4">
              <Avatar initials={initialsFromName(user.name)} size="lg" />
            </div>
            <Input
              label="Nome"
              error={errors.name?.message}
              {...register("name")}
              readOnly
            />
            <Input
              label="E-mail"
              type="email"
              error={errors.email?.message}
              {...register("email")}
              readOnly
            />
            <div className="flex items-end gap-4">
              <Input
                label="Senha"
                type="password"
                defaultValue="********"
                readOnly
              />
              <Link
                href={`${base}/senha`}
                className="shrink-0 pb-2 text-xs font-bold text-blue-base hover:text-blue-dark"
              >
                Alterar
              </Link>
            </div>
            <ErrorState message="Edição de perfil ainda é feita pelo administrador." />
            <div className="flex gap-2 pt-2">
              <Button href={`${base}/chamados`} variant="secondary" className="flex-1">
                Voltar
              </Button>
            </div>
          </form>

          <section className={card}>
            <h2 className="text-md font-bold text-gray-200">Segurança</h2>
            <p className="text-xs text-gray-300">
              {isTech
                ? "Altere sua senha pelo formulário dedicado."
                : "Solicite ao administrador se precisar atualizar seus dados."}
            </p>
            <Button href={`${base}/senha`} variant="secondary" className="w-fit">
              Alterar senha
            </Button>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
