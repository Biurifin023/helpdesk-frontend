import { apiUrl } from "@/lib/api";
import { clearSession, getToken } from "@/lib/auth";

type ApiErrorBody = {
  message?: string;
  errors?: Record<string, string[] | undefined>;
  formErrors?: string[];
};

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[] | undefined>;

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[] | undefined>,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function readError(res: Response): Promise<ApiError> {
  try {
    const data = (await res.json()) as ApiErrorBody;
    return new ApiError(
      data.message || "Não foi possível concluir a solicitação",
      res.status,
      data.errors,
    );
  } catch {
    return new ApiError("Não foi possível concluir a solicitação", res.status);
  }
}

type FetchOptions = RequestInit & {
  token?: string | null;
  skipAuthClear?: boolean;
};

export async function apiFetch<T>(
  path: string,
  options: FetchOptions = {},
): Promise<T> {
  const { token, skipAuthClear, headers, ...rest } = options;
  const authToken = token === undefined ? getToken() : token;

  const res = await fetch(apiUrl(path), {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...headers,
    },
  });

  if (res.status === 401 && !skipAuthClear) {
    clearSession();
  }

  if (!res.ok) {
    throw await readError(res);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}
