/** @deprecated Prefer `@/lib/types` and `@/lib/api/*`. Mantido só para imports legados. */
export type {
  Client,
  Service,
  Technician,
  Ticket,
  TicketStatus,
} from "@/lib/types";

export const ticketExtras: Array<{ name: string; value: string }> = [];
