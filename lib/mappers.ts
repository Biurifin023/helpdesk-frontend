import { formatBRL } from "@/lib/format";
import { initialsFromName } from "@/lib/roles";
import type {
  ApiAvailabilitySlot,
  ApiService,
  ApiTicket,
  ApiUser,
  Client,
  Service,
  Technician,
  Ticket,
  TicketStatus,
} from "@/lib/types";

const statusMap: Record<ApiTicket["status"], TicketStatus> = {
  OPEN: "open",
  IN_PROGRESS: "progress",
  DONE: "done",
};

export const statusToApi: Record<TicketStatus, ApiTicket["status"]> = {
  open: "OPEN",
  progress: "IN_PROGRESS",
  done: "DONE",
};

export function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function mapPerson(user: ApiUser | null | undefined): Client {
  if (!user) {
    return {
      id: "",
      name: "—",
      initials: "—",
      email: "",
      avatarUrl: null,
    };
  }

  return {
    id: user.id,
    name: user.name,
    initials: initialsFromName(user.name),
    email: user.email,
    avatarUrl: user.avatarUrl,
  };
}

export function mapService(service: ApiService): Service {
  return {
    id: service.id,
    name: service.name,
    price: Number(service.price),
    value: formatBRL(Number(service.price)),
    active: service.active,
  };
}

export function mapTechnician(
  user: ApiUser,
  slots: ApiAvailabilitySlot[] = [],
): Technician {
  return {
    id: user.id,
    name: user.name,
    initials: initialsFromName(user.name),
    email: user.email,
    avatarUrl: user.avatarUrl,
    availability: slots.map((slot) => slot.startTime),
  };
}

export function mapClient(user: ApiUser): Client {
  return mapPerson(user);
}

export function mapTicket(ticket: ApiTicket): Ticket {
  const extras = (ticket.additionalServices ?? []).map((item) => ({
    id: item.id,
    name: item.service?.name ?? "Serviço adicional",
    value: formatBRL(Number(item.price)),
  }));

  const technician = mapPerson(ticket.technician);
  const basePrice = Number(ticket.service?.price ?? 0);

  return {
    id: ticket.id,
    title: ticket.title,
    description: ticket.description,
    service: ticket.service?.name ?? "—",
    serviceId: ticket.service?.id ?? "",
    price: Number(ticket.price),
    value: formatBRL(Number(ticket.price)),
    basePrice,
    baseValue: formatBRL(basePrice),
    status: statusMap[ticket.status],
    client: mapPerson(ticket.client),
    technician: {
      ...technician,
      availability: [],
    },
    extras,
    createdAt: formatDateTime(ticket.createdAt),
    updatedAt: formatDateTime(ticket.updatedAt),
  };
}
