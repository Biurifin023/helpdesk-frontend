import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CadastroPage() {
  return (
    <AuthShell>
      <div className="flex w-full flex-col gap-3">
        <div className="flex w-full flex-col gap-10 rounded-[10px] border border-gray-500 p-7">
          <div className="flex flex-col gap-0.5">
            <h1 className="text-lg font-bold text-gray-200">Crie sua conta</h1>
            <p className="text-xs text-gray-300">
              Informe seu nome, e-mail e senha
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <Input label="Nome" type="text" placeholder="Digite o nome completo" />
            <Input label="E-mail" type="email" placeholder="exemplo@mail.com" />
            <Input
              label="Senha"
              type="password"
              placeholder="Digite sua senha"
              hint="Mínimo de 6 dígitos"
            />
          </div>
          <Button href="/cliente/chamados" className="w-full">
            Cadastrar
          </Button>
        </div>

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
