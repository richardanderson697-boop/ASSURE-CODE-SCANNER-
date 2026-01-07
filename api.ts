// API utility functions for making requests to the backend

import type {
  User,
  Repository,
  Scan,
  Violation,
  Report,
  DashboardStats,
  RepositoryProvider,
  ComplianceFramework,
} from "./types"
import { API_ENDPOINTS } from "./constants"

class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown,
  ) {
    super(message)
    this.name = "APIError"
  }
}

async function fetchAPI<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new APIError(error.message || "An error occurred", response.status, error)
  }

  return response.json()
}

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    fetchAPI<{ user: User; token: string }>(API_ENDPOINTS.auth.login, {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  signup: (email: string, password: string, name: string) =>
    fetchAPI<{ user: User; token: string }>(API_ENDPOINTS.auth.signup, {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    }),

  logout: () =>
    fetchAPI(API_ENDPOINTS.auth.logout, {
      method: "POST",
    }),

  me: () => fetchAPI<User>(API_ENDPOINTS.auth.me),
}

// Repository API
export const repositoryAPI = {
  list: () => fetchAPI<Repository[]>(API_ENDPOINTS.repositories.list),

  connect: (provider: RepositoryProvider, repoUrl: string) =>
    fetchAPI<Repository>(API_ENDPOINTS.repositories.connect, {
      method: "POST",
      body: JSON.stringify({ provider, repoUrl }),
    }),

  disconnect: (id: string) =>
    fetchAPI(API_ENDPOINTS.repositories.disconnect.replace(":id", id), {
      method: "DELETE",
    }),

  sync: (id: string) =>
    fetchAPI<Repository>(API_ENDPOINTS.repositories.sync.replace(":id", id), {
      method: "POST",
    }),
}

// Scan API
export const scanAPI = {
  list: () => fetchAPI<Scan[]>(API_ENDPOINTS.scans.list),

  create: (repositoryId: string, frameworks: ComplianceFramework[]) =>
    fetchAPI<Scan>(API_ENDPOINTS.scans.create, {
      method: "POST",
      body: JSON.stringify({ repositoryId, frameworks }),
    }),

  get: (id: string) => fetchAPI<Scan>(API_ENDPOINTS.scans.get.replace(":id", id)),

  cancel: (id: string) =>
    fetchAPI(API_ENDPOINTS.scans.cancel.replace(":id", id), {
      method: "POST",
    }),
}

// Violation API
export const violationAPI = {
  list: (scanId?: string) => {
    const url = scanId ? `${API_ENDPOINTS.violations.list}?scanId=${scanId}` : API_ENDPOINTS.violations.list
    return fetchAPI<Violation[]>(url)
  },

  get: (id: string) => fetchAPI<Violation>(API_ENDPOINTS.violations.get.replace(":id", id)),

  update: (id: string, data: { status?: Violation["status"]; assignedTo?: string }) =>
    fetchAPI<Violation>(API_ENDPOINTS.violations.update.replace(":id", id), {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  resolve: (id: string) =>
    fetchAPI<Violation>(API_ENDPOINTS.violations.resolve.replace(":id", id), {
      method: "POST",
    }),
}

// Report API
export const reportAPI = {
  list: () => fetchAPI<Report[]>(API_ENDPOINTS.reports.list),

  generate: (scanId: string, format: Report["format"]) =>
    fetchAPI<Report>(API_ENDPOINTS.reports.generate, {
      method: "POST",
      body: JSON.stringify({ scanId, format }),
    }),

  download: (id: string) => {
    const url = API_ENDPOINTS.reports.download.replace(":id", id)
    window.open(url, "_blank")
  },
}

// Dashboard API
export const dashboardAPI = {
  stats: () => fetchAPI<DashboardStats>(API_ENDPOINTS.dashboard.stats),
}
