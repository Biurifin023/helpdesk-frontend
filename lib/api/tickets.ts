import { apiFetch } from "@/lib/http";
import { mapTicket, statusToApi } from "@/lib/mappers";
import type { ApiTicket, Ticket, TicketStatus } from "@/lib/types";

type TicketsResponse = { tickets: ApiTicket[] };
type TicketResponse = { ticket: ApiTicket };

export async function listMyTickets(): Promise<Ticket[]> {
  const data = await apiFetch<TicketsResponse>("/tickets");
  return data.tickets.map(mapTicket);
}

export async function listAssignedTickets(): Promise<Ticket[]> {
  const data = await apiFetch<TicketsResponse>("/tickets/assigned");
  return data.tickets.map(mapTicket);
}

export async function listAllTickets(): Promise<Ticket[]> {
  const data = await apiFetch<TicketsResponse>("/tickets/all");
  return data.tickets.map(mapTicket);
}

export async function getTicket(id: string): Promise<Ticket> {
  const data = await apiFetch<TicketResponse>(`/tickets/${id}`);
  return mapTicket(data.ticket);
}

export async function createTicket(input: {
  title: string;
  description: string;
  serviceId: string;
  technicianId: string;
}): Promise<Ticket> {
  const data = await apiFetch<TicketResponse>("/tickets", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return mapTicket(data.ticket);
}

export async function updateTicketStatus(
  id: string,
  status: TicketStatus,
): Promise<Ticket> {
  const data = await apiFetch<TicketResponse>(`/tickets/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status: statusToApi[status] }),
  });
  return mapTicket(data.ticket);
}

export async function addTicketAdditionalService(
  ticketId: string,
  serviceId: string,
): Promise<Ticket> {
  const data = await apiFetch<TicketResponse>(
    `/tickets/${ticketId}/additional-services`,
    {
      method: "POST",
      body: JSON.stringify({ serviceId }),
    },
  );
  return mapTicket(data.ticket);
}
