import { apiFetch } from "@/lib/http";
import { mapClient, mapTechnician } from "@/lib/mappers";
import type {
  ApiAvailabilitySlot,
  ApiUser,
  Client,
  Technician,
} from "@/lib/types";

type ClientsResponse = { clients: ApiUser[] };
type TechniciansResponse = { technicians: ApiUser[] };
type UserResponse = { user: ApiUser };
type AvailabilityResponse = { availability: ApiAvailabilitySlot[] };

export async function listClients(): Promise<Client[]> {
  const data = await apiFetch<ClientsResponse>("/users/clients");
  return data.clients.map(mapClient);
}

export async function listTechnicians(): Promise<Technician[]> {
  const data = await apiFetch<TechniciansResponse>("/users/technicians");
  return data.technicians.map((tech) => mapTechnician(tech));
}

export async function listTechniciansWithAvailability(): Promise<Technician[]> {
  const data = await apiFetch<TechniciansResponse>("/users/technicians");

  return Promise.all(
    data.technicians.map(async (tech) => {
      try {
        const availability = await apiFetch<AvailabilityResponse>(
          `/users/technicians/${tech.id}/availability`,
        );
        return mapTechnician(tech, availability.availability);
      } catch {
        return mapTechnician(tech);
      }
    }),
  );
}

export async function createClient(input: {
  name: string;
  email: string;
  password: string;
}): Promise<Client> {
  const data = await apiFetch<UserResponse>("/users/clients", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return mapClient(data.user);
}

export async function updateClient(
  id: string,
  input: { name?: string; email?: string; password?: string },
): Promise<Client> {
  const data = await apiFetch<UserResponse>(`/users/clients/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return mapClient(data.user);
}

export async function deleteClient(id: string): Promise<void> {
  await apiFetch<{ message: string }>(`/users/clients/${id}`, {
    method: "DELETE",
  });
}

export async function createTechnician(input: {
  name: string;
  email: string;
  password: string;
}): Promise<Technician> {
  const data = await apiFetch<{ user: ApiUser }>("/users/technicians", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return mapTechnician(data.user);
}

export async function updateTechnician(
  id: string,
  input: { name?: string; email?: string },
): Promise<Technician> {
  const data = await apiFetch<UserResponse>(`/users/technicians/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return mapTechnician(data.user);
}

export async function updateTechnicianPassword(
  id: string,
  password: string,
): Promise<void> {
  await apiFetch<{ message: string }>(`/users/technicians/${id}/password`, {
    method: "PATCH",
    body: JSON.stringify({ password }),
  });
}

const WORK_DAYS = ["SEG", "TER", "QUA", "QUI", "SEX"] as const;

function addOneHour(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const next = (hours + 1) % 24;
  return `${String(next).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export async function updateTechnicianAvailability(
  id: string,
  times: string[],
): Promise<void> {
  const slots = WORK_DAYS.flatMap((weekDay) =>
    times.map((startTime) => ({
      weekDay,
      startTime,
      endTime: addOneHour(startTime),
    })),
  );

  await apiFetch(`/users/technicians/${id}/availability`, {
    method: "PUT",
    body: JSON.stringify({ slots }),
  });
}

export async function getTechnician(id: string): Promise<Technician | null> {
  const technicians = await listTechniciansWithAvailability();
  return technicians.find((tech) => tech.id === id) ?? null;
}

export async function getClient(id: string): Promise<Client | null> {
  const clients = await listClients();
  return clients.find((client) => client.id === id) ?? null;
}
