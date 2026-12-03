import { apiFetch } from "@/lib/http";
import { mapService } from "@/lib/mappers";
import type { ApiService, Service } from "@/lib/types";

type ServicesResponse = { services: ApiService[] };
type ServiceResponse = { service: ApiService };

export async function listServices(): Promise<Service[]> {
  const data = await apiFetch<ServicesResponse>("/services");
  return data.services.map(mapService);
}

export async function createService(input: {
  name: string;
  price: number;
  active?: boolean;
}): Promise<Service> {
  const data = await apiFetch<ServiceResponse>("/services", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return mapService(data.service);
}

export async function updateService(
  id: string,
  input: { name?: string; price?: number; active?: boolean },
): Promise<Service> {
  const data = await apiFetch<ServiceResponse>(`/services/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return mapService(data.service);
}

export async function deactivateService(id: string): Promise<Service> {
  const data = await apiFetch<{ service: ApiService }>(
    `/services/${id}/deactivate`,
    { method: "PATCH" },
  );
  return mapService(data.service);
}

export async function activateService(id: string): Promise<Service> {
  const data = await apiFetch<{ service: ApiService }>(
    `/services/${id}/activate`,
    { method: "PATCH" },
  );
  return mapService(data.service);
}
