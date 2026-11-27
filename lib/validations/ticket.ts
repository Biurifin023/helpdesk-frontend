import { z } from "zod";

export const createTicketSchema = z.object({
  title: z
    .string()
    .min(1, "Título é obrigatório")
    .min(3, "Título deve ter pelo menos 3 caracteres")
    .max(100, "Título muito longo"),
  description: z
    .string()
    .min(1, "Descrição é obrigatória")
    .min(10, "Descreva melhor o problema"),
  service: z.string().min(1, "Selecione um serviço"),
});

export const additionalServiceSchema = z.object({
  serviceId: z.string().min(1, "Selecione um serviço"),
  value: z
    .string()
    .min(1, "Valor é obrigatório")
    .refine((val) => {
      const digits = val.replace(/[^\d,]/g, "").replace(",", ".");
      return Number(digits) > 0;
    }, "Informe um valor válido"),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type AdditionalServiceInput = z.infer<typeof additionalServiceSchema>;
