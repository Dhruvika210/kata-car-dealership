import { ApiResponse } from "./types";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

async function request<T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(url, { ...options, headers });
  return res.json();
}

export const api = {
  // Auth
  register: (data: { name: string; email: string; password: string; role?: string }) =>
    request("/api/auth/register", { method: "POST", body: JSON.stringify(data) }),

  login: (data: { email: string; password: string }) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),

  me: () => request("/api/auth/me"),

  // Vehicles
  getVehicles: () => request("/api/vehicles"),

  searchVehicles: (params: Record<string, string>) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/vehicles/search?${qs}`);
  },

  getVehicle: (id: string) => request(`/api/vehicles/${id}`),

  createVehicle: (data: Record<string, unknown>) =>
    request("/api/vehicles", { method: "POST", body: JSON.stringify(data) }),

  updateVehicle: (id: string, data: Record<string, unknown>) =>
    request(`/api/vehicles/${id}`, { method: "PUT", body: JSON.stringify(data) }),

  deleteVehicle: (id: string) =>
    request(`/api/vehicles/${id}`, { method: "DELETE" }),

  purchaseVehicle: (id: string, quantity?: number) =>
    request(`/api/vehicles/${id}/purchase`, {
      method: "POST",
      body: JSON.stringify({ quantity: quantity ?? 1 }),
    }),

  restockVehicle: (id: string, quantity: number) =>
    request(`/api/vehicles/${id}/restock`, {
      method: "POST",
      body: JSON.stringify({ quantity }),
    }),

  seed: () => request("/api/seed", { method: "POST" }),
};
