import { apiUrl } from "@/lib/api";
import { getToken, type AuthUser } from "@/lib/auth";
import { ApiError, apiFetch } from "@/lib/http";

type UserResponse = { user: AuthUser };

export async function updateOwnProfile(input: {
  name?: string;
  email?: string;
}): Promise<AuthUser> {
  const data = await apiFetch<UserResponse>("/auth/profile", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return data.user;
}

export async function changeOwnPassword(input: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  await apiFetch<{ message: string }>("/auth/password", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function deleteOwnAccount(): Promise<void> {
  await apiFetch<{ message: string }>("/auth/account", {
    method: "DELETE",
  });
}

export async function uploadOwnAvatar(file: File): Promise<AuthUser> {
  const token = getToken();
  const body = new FormData();
  body.append("avatar", file);

  const res = await fetch(apiUrl("/auth/avatar"), {
    method: "PATCH",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body,
  });

  if (!res.ok) {
    let message = "Erro ao enviar avatar";
    try {
      const data = (await res.json()) as { message?: string };
      if (data.message) message = data.message;
    } catch {
      // ignore
    }
    throw new ApiError(message, res.status);
  }

  const data = (await res.json()) as UserResponse;
  return data.user;
}

export function avatarSrc(avatarUrl?: string | null): string | null {
  if (!avatarUrl) return null;
  if (avatarUrl.startsWith("http")) return avatarUrl;
  return apiUrl(avatarUrl);
}
