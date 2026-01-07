export const COMPLIANCE_FRAMEWORKS = {
  SOC2: {
    name: "SOC 2 Type II",
    shortName: "SOC 2",
    description: "Service Organization Control 2",
    color: "text-blue-500",
    icon: "shield",
  },
  HIPAA: {
    name: "HIPAA",
    shortName: "HIPAA",
    description: "Health Insurance Portability and Accountability Act",
    color: "text-green-500",
    icon: "heart",
  },
  PCI_DSS: {
    name: "PCI DSS",
    shortName: "PCI DSS",
    description: "Payment Card Industry Data Security Standard",
    color: "text-purple-500",
    icon: "credit-card",
  },
  GDPR: {
    name: "GDPR",
    shortName: "GDPR",
    description: "General Data Protection Regulation",
    color: "text-amber-500",
    icon: "lock",
  },
  ISO_27001: {
    name: "ISO 27001",
    shortName: "ISO 27001",
    description: "Information Security Management",
    color: "text-cyan-500",
    icon: "certificate",
  },
  NIST: {
    name: "NIST CSF",
    shortName: "NIST",
    description: "National Institute of Standards and Technology",
    color: "text-pink-500",
    icon: "flag",
  },
} as const

export const SEVERITY_CONFIG = {
  critical: {
    label: "Critical",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20",
    priority: 1,
  },
  high: {
    label: "High",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    priority: 2,
  },
  medium: {
    label: "Medium",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    priority: 3,
  },
  low: {
    label: "Low",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    priority: 4,
  },
  info: {
    label: "Info",
    color: "text-gray-500",
    bgColor: "bg-gray-500/10",
    borderColor: "border-gray-500/20",
    priority: 5,
  },
} as const

export const REPOSITORY_PROVIDERS = {
  github: {
    name: "GitHub",
    icon: "github",
    color: "text-gray-900 dark:text-white",
  },
  gitlab: {
    name: "GitLab",
    icon: "gitlab",
    color: "text-orange-500",
  },
  bitbucket: {
    name: "Bitbucket",
    icon: "bitbucket",
    color: "text-blue-500",
  },
} as const

export const SCAN_STATUS_CONFIG = {
  pending: {
    label: "Pending",
    color: "text-gray-500",
    bgColor: "bg-gray-500/10",
  },
  running: {
    label: "Running",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  completed: {
    label: "Completed",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  failed: {
    label: "Failed",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
} as const

export const API_ENDPOINTS = {
  auth: {
    login: "/api/auth/login",
    signup: "/api/auth/signup",
    logout: "/api/auth/logout",
    me: "/api/auth/me",
  },
  repositories: {
    list: "/api/repositories",
    connect: "/api/repositories/connect",
    disconnect: "/api/repositories/:id/disconnect",
    sync: "/api/repositories/:id/sync",
  },
  scans: {
    list: "/api/scans",
    create: "/api/scans",
    get: "/api/scans/:id",
    cancel: "/api/scans/:id/cancel",
  },
  violations: {
    list: "/api/violations",
    get: "/api/violations/:id",
    update: "/api/violations/:id",
    resolve: "/api/violations/:id/resolve",
  },
  reports: {
    list: "/api/reports",
    generate: "/api/reports/generate",
    download: "/api/reports/:id/download",
  },
  dashboard: {
    stats: "/api/dashboard/stats",
  },
} as const

export const ROUTES = {
  home: "/",
  login: "/login",
  signup: "/signup",
  dashboard: "/dashboard",
  repositories: "/dashboard/repositories",
  scans: "/dashboard/scans",
  scanDetail: (id: string) => `/dashboard/scans/${id}`,
  violations: "/dashboard/violations",
  reports: "/dashboard/reports",
  settings: "/dashboard/settings",
} as const
