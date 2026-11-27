import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <AuthShell>
      <div className="flex w-full flex-col gap-3">
        <div className="flex w-full flex-col gap-10 rounded-[10px] border border-gray-500 p-7">
          <div className="flex flex-col gap-0.5">
            <h1 className="text-lg font-bold text-gray-200">Acesse o portal</h1>
            <p className="text-xs text-gray-300">
              Entre usando seu e-mail e senha cadastrados
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <Input label="E-mail" type="email" placeholder="exemplo@mail.com" />
            <Input label="Senha" type="password" placeholder="Digite sua senha" />
          </div>
          <Button href="/admin/chamados" className="w-full">
            Entrar
          </Button>
        </div>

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
