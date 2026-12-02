export type TicketStatus = "open" | "progress" | "done";

export type Service = {
  id: string;
  name: string;
  value: string;
  price: number;
  active: boolean;
};

export type Technician = {
  id: string;
  name: string;
  initials: string;
  email: string;
  availability: string[];
  avatarUrl?: string | null;
};

export type Client = {
  id: string;
  name: string;
  initials: string;
  email: string;
  avatarUrl?: string | null;
};

export type TicketExtra = {
  id: string;
  name: string;
  value: string;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  service: string;
  serviceId: string;
  value: string;
  price: number;
  basePrice: number;
  baseValue: string;
  status: TicketStatus;
  client: Client;
  technician: Technician;
  extras: TicketExtra[];
  createdAt: string;
  updatedAt: string;
};

export type ApiUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "TECNICO" | "CLIENTE";
  avatarUrl?: string | null;
};

export type ApiService = {
  id: string;
  name: string;
  price: number;
  active: boolean;
};

export type ApiTicket = {
  id: string;
  title: string;
  description: string;
  status: "OPEN" | "IN_PROGRESS" | "DONE";
  price: number;
  service: ApiService | null;
  client: ApiUser | null;
  technician: ApiUser | null;
  additionalServices?: Array<{
    id: string;
    price: number;
    service: ApiService | null;
  }>;
  createdAt: string;
  updatedAt: string;
};

export type ApiAvailabilitySlot = {
  id?: string;
  weekDay: string;
  startTime: string;
  endTime: string;
};
