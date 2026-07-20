const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const APP_URL = import.meta.env.VITE_APP_URL || "http://localhost:3000";

export interface WonderUser {
  id: string;
  name: string;
  email: string;
  created_at: string;
  role?: string;
  status?: string;
}

export interface AuthTokenResponse {
  access_token: string;
  token_type: string;
  user: WonderUser;
}

export interface BackendScrapeResult {
  url: string;
  title?: string;
  businessName?: string;
  description?: string;
  logoUrl?: string;
  language?: string;
  addresses?: string[];
  schemas?: Array<Record<string, unknown>>;
  technologies?: string[];
  scores?: {
    total?: number;
  };
  openingHours?: string[];
  socialLinks?: Record<string, string>;
  rawMeta?: Record<string, string>;
}

export interface BackendCompetitor {
  domain: string;
  position?: number;
  score?: number;
  evidence?: string;
  confidence?: string;
  faviconUrl?: string;
}

async function readJsonResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      data && typeof data === "object" && "detail" in data
        ? String((data as { detail: unknown }).detail)
        : "Request failed";
    throw new Error(message);
  }
  return data as T;
}

export async function loginToWonder(email: string, password: string) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return readJsonResponse<AuthTokenResponse>(response);
}

export async function signupToWonder(input: { name: string; email: string; password: string }) {
  const response = await fetch(`${API_URL}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return readJsonResponse<AuthTokenResponse>(response);
}

export async function googleLoginToWonder(credential: string) {
  const response = await fetch(`${API_URL}/api/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential }),
  });
  return readJsonResponse<AuthTokenResponse>(response);
}

export async function saveWonderBusiness(
  token: string,
  input: {
    url: string;
    businessName?: string;
    category?: string;
    location?: string;
    logoUrl?: string;
    businessDescription?: string;
    competitors?: string[];
    trackedPages?: string[];
    services?: string[];
  },
) {
  const response = await fetch(`${API_URL}/api/user/businesses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  });
  return readJsonResponse(response);
}

export async function scrapeWonderBusiness(input: {
  url: string;
  category?: string;
  location?: string;
}) {
  const scanId = createPublicScanId(input.url);
  const response = await fetch(`${API_URL}/api/scrape`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-wonder-device-id": getPublicDeviceId(),
      "x-wonder-scan-id": scanId,
    },
    body: JSON.stringify(input),
  });
  return readJsonResponse<BackendScrapeResult>(response);
}

export async function findWonderCompetitors(input: {
  url: string;
  businessName?: string;
  category?: string;
  location?: string;
  description?: string;
}) {
  const response = await fetch(`${API_URL}/api/public/competitors`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-wonder-device-id": getPublicDeviceId(),
      "x-wonder-scan-id": getPublicScanId(input.url),
    },
    body: JSON.stringify(input),
  });
  const data = await readJsonResponse<{ success: boolean; competitors: BackendCompetitor[]; error?: string }>(response);
  if (!data.success) {
    throw new Error(data.error || "Competitor lookup failed");
  }
  return data.competitors || [];
}

export async function createWonderHandoff(token: string) {
  const response = await fetch(`${API_URL}/api/auth/handoff`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  return readJsonResponse<{ code: string; expires_at: string }>(response);
}

export async function openWonderApp(token: string, next = "/") {
  const handoff = await createWonderHandoff(token);
  const callbackUrl = new URL("/auth/callback", APP_URL);
  callbackUrl.searchParams.set("code", handoff.code);
  callbackUrl.searchParams.set("next", next);
  window.location.href = callbackUrl.toString();
}

function getPublicDeviceId() {
  const key = "wonder_public_device_id_v1";
  try {
    const existing = window.localStorage.getItem(key);
    if (existing) return existing;
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    window.localStorage.setItem(key, id);
    return id;
  } catch {
    return "landing-device-unavailable";
  }
}

function createPublicScanId(url: string) {
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  try {
    window.sessionStorage.setItem(publicScanKey(url), id);
  } catch {}
  return id;
}

function getPublicScanId(url: string) {
  try {
    const existing = window.sessionStorage.getItem(publicScanKey(url));
    if (existing) return existing;
  } catch {}
  return createPublicScanId(url);
}

function publicScanKey(url: string) {
  return `wonder_public_scan_id:${normalizeUrlKey(url)}`;
}

function normalizeUrlKey(url: string) {
  return String(url || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
}
