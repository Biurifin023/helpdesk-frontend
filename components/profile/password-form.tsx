import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type PasswordPageProps = {
  role: "tecnico" | "cliente";
};

export function PasswordPage({ role }: PasswordPageProps) {
  const isTech = role === "tecnico";
  const base = isTech ? "/tecnico" : "/cliente";

  return (
    <AppShell role={isTech ? "TÉCNICO" : "CLIENTE"} activeHref={`${base}/chamados`}>
      <div className="mx-auto flex w-full max-w-[480px] flex-col gap-6">
        <h1 className="text-xl font-bold text-blue-dark">Alterar senha</h1>

        <section className="flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-white p-6">
          <Input label="Senha atual" type="password" placeholder="Digite sua senha atual" />
          <Input
            label="Nova senha"
            type="password"
            placeholder="Digite sua nova senha"
            hint="Mínimo de 6 dígitos"
          />
          <Input label="Confirmar nova senha" type="password" placeholder="Repita a nova senha" />
          <div className="flex gap-2 pt-2">
            <Button href={`${base}/perfil`} variant="secondary" className="flex-1">
              Cancelar
            </Button>
            <Button href={`${base}/perfil`} className="flex-1">
              Salvar
            </Button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
