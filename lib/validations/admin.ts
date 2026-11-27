import { z } from "zod";

const moneyRegex = /^R\$\s?\d{1,3}(\.\d{3})*(,\d{2})?$|^\d+([.,]\d{1,2})?$/;

export const clientSchema = z.object({
  name: z
    .string()
    .min(1, "Nome é obrigatório")
    .min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z
    .string()
    .min(1, "E-mail é obrigatório")
    .email("E-mail inválido"),
});

export const serviceSchema = z.object({
  name: z
    .string()
    .min(1, "Nome é obrigatório")
    .min(3, "Nome deve ter pelo menos 3 caracteres"),
  value: z
    .string()
    .min(1, "Valor é obrigatório")
    .refine(
      (val) =>
        moneyRegex.test(val.trim()) ||
        Number(val.replace(/[^\d,]/g, "").replace(",", ".")) > 0,
      { message: "Informe um valor válido (ex: R$ 100,00)" },
    ),
});

const technicianBaseSchema = z.object({
  name: z
    .string()
    .min(1, "Nome é obrigatório")
    .min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z
    .string()
    .min(1, "E-mail é obrigatório")
    .email("E-mail inválido"),
  availability: z.array(z.string()).min(1, "Selecione ao menos um horário"),
});

export const createTechnicianSchema = technicianBaseSchema.extend({
  password: z
    .string()
    .min(1, "Senha é obrigatória")
    .min(6, "Mínimo de 6 caracteres"),
});

export const updateTechnicianSchema = technicianBaseSchema.extend({
  password: z
    .string()
    .optional()
    .refine((val) => !val || val.length >= 6, {
      message: "Mínimo de 6 caracteres",
    }),
});

export type ClientInput = z.infer<typeof clientSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type CreateTechnicianInput = z.infer<typeof createTechnicianSchema>;
export type UpdateTechnicianInput = z.infer<typeof updateTechnicianSchema>;
