"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
import {
  deleteOwnAccount,
  fetchOwnProfile,
  updateOwnProfile,
  uploadOwnAvatar,
} from "@/lib/api/profile";
import {
  clearSession,
  getStoredUser,
  getToken,
  saveSession,
  type AuthUser,
} from "@/lib/auth";
import { initialsFromName } from "@/lib/roles";
import { profileSchema, type ProfileInput } from "@/lib/validations/profile";

type ProfilePageProps = {
  role: "tecnico" | "cliente";
};

const card =
  "flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-white p-6";

export function ProfilePage({ role }: ProfilePageProps) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const isTech = role === "tecnico";
  const base = isTech ? "/tecnico" : "/cliente";

  const [user, setUser] = useState<AuthUser | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [busyAvatar, setBusyAvatar] = useState(false);
  const [busyDelete, setBusyDelete] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "" },
  });

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      const stored = getStoredUser();
      if (stored && !cancelled) {
        setUser(stored);
        reset({ name: stored.name, email: stored.email });
      }

      try {
        const fresh = await fetchOwnProfile();
        if (cancelled) return;
        const token = getToken();
        if (token) saveSession(token, fresh);
        setUser(fresh);
        reset({ name: fresh.name, email: fresh.email });
      } catch {
        // Mantém dados locais se /auth/me falhar
      }
    }

    void loadProfile();
    return () => {
      cancelled = true;
    };
  }, [reset]);

  function persistUser(next: AuthUser) {
    const token = getToken();
    if (!token) return;
    saveSession(token, next);
    setUser(next);
  }

  async function onSubmit(data: ProfileInput) {
    setFormError(null);
    setSuccess(null);
    try {
      const updated = await updateOwnProfile(data);
      persistUser(updated);
      setSuccess("Perfil atualizado");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao salvar perfil");
    }
  }

  async function onPickAvatar(fileList: FileList | null) {
    const file = fileList?.[0];
    if (!file) return;

    setBusyAvatar(true);
    setFormError(null);
    setSuccess(null);
    try {
      const updated = await uploadOwnAvatar(file);
      persistUser(updated);
      setSuccess("Avatar atualizado");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao enviar avatar");
    } finally {
      setBusyAvatar(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function onDeleteAccount() {
    if (
      !window.confirm(
        "Excluir sua conta também remove todos os seus chamados. Continuar?",
      )
    ) {
      return;
    }

    setBusyDelete(true);
    setFormError(null);
    try {
      await deleteOwnAccount();
      clearSession();
      router.replace("/login");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao excluir conta");
      setBusyDelete(false);
    }
  }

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
          <form onSubmit={handleSubmit(onSubmit)} noValidate className={card}>
            <h2 className="text-md font-bold text-gray-200">Dados pessoais</h2>
            <div className="flex items-center gap-4">
              <Avatar
                initials={initialsFromName(user.name)}
                size="lg"
                src={user.avatarUrl}
              />
              <div className="flex flex-col gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="h-8 text-xs"
                  disabled={busyAvatar}
                  onClick={() => fileRef.current?.click()}
                >
                  {busyAvatar ? "Enviando..." : "Nova imagem"}
                </Button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                  className="hidden"
                  onChange={(event) => void onPickAvatar(event.target.files)}
                />
              </div>
            </div>
            <Input
              label="Nome"
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="E-mail"
              type="email"
              error={errors.email?.message}
              {...register("email")}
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
            {formError ? <ErrorState message={formError} /> : null}
            {success ? (
              <p className="text-xs text-feedback-done">{success}</p>
            ) : null}
            <div className="flex gap-2 pt-2">
              <Button
                href={`${base}/chamados`}
                variant="secondary"
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? "Salvando..." : "Salvar"}
              </Button>
            </div>
          </form>

          <section className={card}>
            <h2 className="text-md font-bold text-gray-200">Segurança</h2>
            <p className="text-xs text-gray-300">
              Mantenha sua conta protegida atualizando a senha periodicamente.
            </p>
            <Button href={`${base}/senha`} variant="secondary" className="w-fit">
              Alterar senha
            </Button>

            {!isTech ? (
              <div className="mt-4 flex flex-col gap-3 border-t border-gray-500 pt-4">
                <p className="text-xs text-gray-300">
                  Ao excluir a conta, todos os seus chamados também serão removidos.
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  className="w-fit"
                  disabled={busyDelete}
                  onClick={() => void onDeleteAccount()}
                >
                  {busyDelete ? "Excluindo..." : "Excluir minha conta"}
                </Button>
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </AppShell>
  );
}
