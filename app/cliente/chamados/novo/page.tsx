import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/mock-data";

const card =
  "flex flex-col gap-5 rounded-[10px] border border-gray-500 bg-gray-600 p-5 lg:p-6";

export default function ClienteNovoChamadoPage() {
  return (
    <AppShell role="CLIENTE" activeHref="/cliente/chamados/novo">
      <div className="mx-auto flex w-full max-w-250 flex-col gap-6">
        <h1 className="text-xl font-bold text-blue-dark">Novo chamado</h1>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_340px]">
          <section className={card}>
            <div className="flex flex-col gap-1">
              <h2 className="text-md font-bold text-gray-200">Informações</h2>
              <p className="text-xs text-gray-300">
                Configure os dados do chamado para que possamos atender você.
              </p>
            </div>
            <Input label="Título" defaultValue="Backup não está funcionando" />
            <Textarea
              label="Descrição"
              defaultValue="O sistema de backup automático parou de funcionar. Última execução bem-sucedida foi há uma semana."
            />
            <Select label="Categoria de Serviço" defaultValue="Recuperação de Dados">
              <option value="Recuperação de Dados">Recuperação de Dados</option>
              {services
                .filter((s) => s.active && s.name !== "Recuperação de dados")
                .map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
            </Select>
          </section>

          <aside className={`${card} self-start`}>
            <h2 className="text-md font-bold text-gray-200">Resumo</h2>

            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-gray-400">Categoria de serviço</span>
              <span className="text-sm text-gray-200">Recuperação de Dados</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-gray-400">Custo inicial</span>
              <span className="text-lg font-bold text-gray-200">R$ 200,00</span>
            </div>

            <p className="text-xs leading-relaxed text-gray-300">
              O chamado será atribuído automaticamente a um técnico disponível.
            </p>

            <Button href="/cliente/chamados" className="w-full">
              Criar chamado
            </Button>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
