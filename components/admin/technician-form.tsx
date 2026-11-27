import { FormCard } from "@/components/admin/form-card";
import { Input } from "@/components/ui/input";
import { TimePill } from "@/components/ui/time-pill";
import type { Technician } from "@/lib/mock-data";

const slots = [
  "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00",
];

export function TechnicianForm({ title, technician }: { title: string; technician?: Technician }) {
  const selected = new Set(technician?.availability ?? []);

  return (
    <FormCard
      title={title}
      subtitle="Defina os dados do técnico e seus horários de atendimento"
      backHref="/admin/tecnicos"
    >
      <Input label="Nome" placeholder="Nome completo" defaultValue={technician?.name} />
      <Input label="E-mail" type="email" placeholder="exemplo@mail.com" defaultValue={technician?.email} />
      <Input
        label="Senha"
        type="password"
        placeholder={technician ? "Deixe em branco para manter" : "Defina a senha de acesso"}
        hint="Mínimo de 6 dígitos"
      />
      <div className="flex flex-col gap-2">
        <span className="text-xxs font-bold uppercase tracking-[0.6px] text-gray-300">
          Horários de atendimento
        </span>
        <div className="flex flex-wrap gap-2">
          {slots.map((time) => (
            <TimePill key={time} time={time} selected={selected.has(time)} />
          ))}
        </div>
      </div>
    </FormCard>
  );
}
