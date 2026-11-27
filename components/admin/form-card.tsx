"use client";

import Link from "next/link";
import type { FormEvent, ReactNode } from "react";
import { Button } from "@/components/ui/button";

type FormCardProps = {
  title: string;
  subtitle?: string;
  backHref: string;
  submitLabel?: string;
  children: ReactNode;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function FormCard({
  title,
  subtitle,
  backHref,
  submitLabel = "Salvar",
  children,
  onSubmit,
}: FormCardProps) {
  return (
    <div className="flex max-w-[480px] flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Link href={backHref} className="text-xs font-bold text-gray-300 hover:text-gray-200">
          ← Voltar
        </Link>
        <h1 className="text-xl font-bold text-blue-dark">{title}</h1>
      </div>
      <form
        onSubmit={onSubmit}
        noValidate
        className="flex flex-col gap-8 rounded-[10px] border border-gray-500 p-7"
      >
        {subtitle ? <p className="text-xs text-gray-300">{subtitle}</p> : null}
        <div className="flex flex-col gap-5">{children}</div>
        <div className="flex gap-2">
          <Button href={backHref} variant="secondary" className="flex-1">
            Cancelar
          </Button>
          <Button type="submit" className="flex-1">
            {submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}
