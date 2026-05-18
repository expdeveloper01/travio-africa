export class ApiError extends Error {
  status: number;
  data: unknown;
  url: string | null;

  constructor({ message, status = 0, data = null, url = null }: { message?: string; status?: number; data?: unknown; url?: string | null }) {
    super(message || "Request failed");
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.url = url;
  }
}

function joinUrl(base: string, path: string): string {
  if (!path) return base;
  if (/^https?:\/\//i.test(path)) return path;
  const cleanedBase = base.replace(/\/+$/, "");
  const cleanedPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanedBase}${cleanedPath}`;
}

function buildQuery(params?: Record<string, unknown>): string {
  if (!params) return "";
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value)) {
      for (const entry of value) {
        if (entry === undefined || entry === null || entry === "") continue;
        search.append(key, String(entry));
      }
      continue;
    }
    search.append(key, String(value));
  }
  const query = search.toString();
  return query ? `?${query}` : "";
}

async function parseResponse(response: Response): Promise<unknown> {
  if (response.status === 204) return null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      return await response.json();
    } catch {
      return null;
    }
  }
  try {
    return await response.text();
  } catch {
    return null;
  }
}

function getErrorMessage(data: unknown, response: Response): string {
  const dataObj = data as { message?: string; error?: string } | null;
  return (
    (dataObj && (dataObj.message || dataObj.error)) ||
    response.statusText ||
    `Request failed with status ${response.status}`
  );
}

interface ApiRequestOptions {
  method?: string;
  params?: Record<string, unknown>;
  body?: unknown;
  signal?: AbortSignal;
  auth?: boolean;
  headers?: Record<string, string>;
}

export async function apiRequest(path: string, options: ApiRequestOptions = {}) {
  const {
    method = "GET",
    params,
    body,
    signal,
    auth = true,
    headers = {},
  } = options;

  const url = `${joinUrl(getApiBaseUrl(), path)}${buildQuery(params)}`;

  const finalHeaders: Record<string, string> = {
    Accept: "application/json",
    ...headers,
  };

  let payload: string | undefined;
  if (body !== undefined && body !== null) {
    if (body instanceof FormData) {
      payload = body as unknown as string;
    } else {
      finalHeaders["Content-Type"] = finalHeaders["Content-Type"] || "application/json";
      payload = typeof body === "string" ? body : JSON.stringify(body);
    }
  }

  if (auth) {
    try {
      const token = await getAuthToken();
      if (token) finalHeaders.Authorization = `Bearer ${token}`;
    } catch {
      // Allow unauthenticated requests to proceed
    }
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: finalHeaders,
      body: payload,
      signal,
      credentials: "include",
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new ApiError({
      message: error instanceof Error ? error.message : "Network request failed",
      url,
    });
  }

  const data = await parseResponse(response);

  if (!response.ok) {
    throw new ApiError({
      message: getErrorMessage(data, response),
      status: response.status,
      data,
      url,
    });
  }

  return data;
}

export function unwrap(payload: unknown, key?: string): unknown {
  if (!payload || typeof payload !== "object") return payload;
  const payloadObj = payload as Record<string, unknown>;
  if (key && payloadObj?.data && typeof payloadObj.data === "object") {
    const dataObj = payloadObj.data as Record<string, unknown>;
    if (dataObj[key] !== undefined) return dataObj[key];
  }
  if (payloadObj?.data !== undefined) return payloadObj.data;
  return payload;
}

function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL || "https://api.travio-africa.com";
}

async function getAuthToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const saved = localStorage.getItem("auth_token");
  return saved || null;
}