import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { technicians, clients } from "@/lib/mock-data";

type ProfilePageProps = {
  role: "tecnico" | "cliente";
};

const card = "flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-white p-6";

export function ProfilePage({ role }: ProfilePageProps) {
  const isTech = role === "tecnico";
  const user = isTech ? technicians[0] : clients[0];
  const base = isTech ? "/tecnico" : "/cliente";

  return (
    <AppShell role={isTech ? "TÉCNICO" : "CLIENTE"} activeHref={`${base}/chamados`}>
      <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-6">
        <h1 className="text-xl font-bold text-blue-dark">Perfil</h1>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <section className={card}>
            <h2 className="text-md font-bold text-gray-200">Dados pessoais</h2>
            <div className="flex items-center gap-4">
              <Avatar initials={user.initials} size="lg" />
              <Button variant="secondary" className="h-8 text-xs">
                Nova imagem
              </Button>
            </div>
            <Input label="Nome" defaultValue={user.name} />
            <Input label="E-mail" type="email" defaultValue={user.email} />
            <div className="flex items-end gap-4">
              <Input label="Senha" type="password" defaultValue="12345678" readOnly />
              <Link
                href={`${base}/senha`}
                className="shrink-0 pb-2 text-xs font-bold text-blue-base hover:text-blue-dark"
              >
                Alterar
              </Link>
            </div>
            <div className="flex gap-2 pt-2">
              <Button href={`${base}/chamados`} variant="secondary" className="flex-1">
                Cancelar
              </Button>
              <Button className="flex-1">Salvar</Button>
            </div>
          </section>

          {isTech ? (
            <section className={card}>
              <h2 className="text-md font-bold text-gray-200">Disponibilidade</h2>
              <p className="text-xs text-gray-300">
                Horários em que você está disponível para atender chamados.
              </p>
              <div className="flex flex-wrap gap-2">
                {technicians[0].availability.map((hour) => (
                  <span
                    key={hour}
                    className="inline-flex h-7 items-center rounded-full bg-gray-200 px-3 text-xs font-bold text-gray-600"
                  >
                    {hour}
                  </span>
                ))}
                {["17:00", "18:00"].map((hour) => (
                  <span
                    key={hour}
                    className="inline-flex h-7 items-center rounded-full border border-gray-500 px-3 text-xs font-bold text-gray-400"
                  >
                    {hour}
                  </span>
                ))}
              </div>
            </section>
          ) : (
            <section className={card}>
              <h2 className="text-md font-bold text-gray-200">Segurança</h2>
              <p className="text-xs text-gray-300">
                Mantenha sua conta protegida atualizando sua senha periodicamente.
              </p>
              <Button href={`${base}/senha`} variant="secondary" className="w-fit">
                Alterar senha
              </Button>
            </section>
          )}
        </div>
      </div>
    </AppShell>
  );
}
