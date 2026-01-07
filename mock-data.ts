// Mock data for development and testing

import type { Repository, Scan, Violation, Report, DashboardStats } from "./types"

export const mockRepositories: Repository[] = [
  {
    id: "1",
    name: "frontend-app",
    provider: "github",
    url: "https://github.com/company/frontend-app",
    owner: "company",
    isActive: true,
    lastScanDate: "2024-01-02T10:30:00Z",
    totalScans: 12,
    openIssues: 8,
    resolvedIssues: 45,
    connectedAt: "2023-12-01T00:00:00Z",
  },
  {
    id: "2",
    name: "backend-api",
    provider: "github",
    url: "https://github.com/company/backend-api",
    owner: "company",
    isActive: true,
    lastScanDate: "2024-01-01T14:20:00Z",
    totalScans: 8,
    openIssues: 3,
    resolvedIssues: 28,
    connectedAt: "2023-12-15T00:00:00Z",
  },
  {
    id: "3",
    name: "mobile-app",
    provider: "gitlab",
    url: "https://gitlab.com/company/mobile-app",
    owner: "company",
    isActive: false,
    totalScans: 4,
    openIssues: 0,
    resolvedIssues: 12,
    connectedAt: "2024-01-01T00:00:00Z",
  },
]

export const mockScans: Scan[] = [
  {
    id: "1",
    repositoryId: "1",
    repositoryName: "frontend-app",
    frameworks: ["SOC2", "HIPAA"],
    status: "completed",
    progress: 100,
    startedAt: "2024-01-02T10:30:00Z",
    completedAt: "2024-01-02T10:45:00Z",
    totalViolations: 8,
    criticalCount: 2,
    highCount: 3,
    mediumCount: 2,
    lowCount: 1,
    infoCount: 0,
    complianceScore: 78,
  },
  {
    id: "2",
    repositoryId: "2",
    repositoryName: "backend-api",
    frameworks: ["PCI_DSS", "GDPR"],
    status: "running",
    progress: 65,
    startedAt: "2024-01-02T11:00:00Z",
    totalViolations: 0,
    criticalCount: 0,
    highCount: 0,
    mediumCount: 0,
    lowCount: 0,
    infoCount: 0,
    complianceScore: 0,
  },
]

export const mockViolations: Violation[] = [
  {
    id: "1",
    scanId: "1",
    title: "Hardcoded API credentials detected",
    description:
      "API credentials found hardcoded in source code. This violates security best practices and compliance requirements.",
    severity: "critical",
    framework: "SOC2",
    category: "Access Control",
    filePath: "src/utils/api-client.ts",
    lineNumber: 42,
    codeSnippet: 'const API_KEY = "sk_live_1234567890abcdef";\nconst API_SECRET = "secret_key_here";',
    recommendation: "Move credentials to environment variables and use a secrets manager.",
    cweId: "CWE-798",
    cvssScore: 9.1,
    affectedFrameworks: ["SOC2", "HIPAA", "PCI_DSS"],
    status: "open",
    createdAt: "2024-01-02T10:35:00Z",
    updatedAt: "2024-01-02T10:35:00Z",
  },
]

export const mockReports: Report[] = [
  {
    id: "1",
    name: "SOC 2 Compliance Report - Q1 2024",
    scanId: "1",
    repositoryName: "frontend-app",
    frameworks: ["SOC2"],
    generatedAt: "2024-01-02T11:00:00Z",
    generatedBy: "admin@company.com",
    format: "pdf",
    size: "2.4 MB",
    status: "ready",
  },
]

export const mockDashboardStats: DashboardStats = {
  totalRepositories: 3,
  activeScans: 1,
  totalViolations: 8,
  complianceScore: 82,
  recentScans: mockScans,
  violationTrend: [
    { date: "2024-01-01", critical: 3, high: 5, medium: 8, low: 4 },
    { date: "2024-01-02", critical: 2, high: 3, medium: 6, low: 3 },
  ],
}
