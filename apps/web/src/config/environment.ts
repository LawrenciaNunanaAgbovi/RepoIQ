const DEFAULT_API_BASE_URL = import.meta.env.DEV ? "http://127.0.0.1:8000" : "/api";

function normalizeApiBaseUrl(value: string | undefined): string {
  const configuredUrl = value?.trim() || DEFAULT_API_BASE_URL;
  return configuredUrl.replace(/\/+$/, "") || DEFAULT_API_BASE_URL;
}

export const environment = Object.freeze({
  apiBaseUrl: normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL),
});
