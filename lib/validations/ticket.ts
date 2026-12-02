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
  serviceId: z.string().min(1, "Selecione um serviço"),
  technicianId: z.string().min(1, "Selecione um técnico"),
});

export const additionalServiceSchema = z.object({
  serviceId: z.string().min(1, "Selecione um serviço"),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type AdditionalServiceInput = z.infer<typeof additionalServiceSchema>;
