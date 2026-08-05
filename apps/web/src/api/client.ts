import { environment } from "../config/environment";

export class ApiClientError extends Error {
  constructor(
    readonly status: number,
    readonly statusText: string,
  ) {
    super(`RepoIQ API request failed with ${status} ${statusText}`);
    this.name = "ApiClientError";
  }
}

function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${environment.apiBaseUrl}${normalizedPath}`;
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  const response = await fetch(buildApiUrl(path), {
    ...init,
    headers,
  });

  if (!response.ok) {
    throw new ApiClientError(response.status, response.statusText);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
