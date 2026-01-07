// Core data types for the AssureCode platform

export type ComplianceFramework = "SOC2" | "HIPAA" | "PCI_DSS" | "GDPR" | "ISO_27001" | "NIST"

export type ScanStatus = "pending" | "running" | "completed" | "failed"

export type ViolationSeverity = "critical" | "high" | "medium" | "low" | "info"

export type RepositoryProvider = "github" | "gitlab" | "bitbucket"

export interface User {
  id: string
  email: string
  name: string
  organization?: string
  role: "admin" | "user" | "viewer"
  createdAt: string
}

export interface Repository {
  id: string
  name: string
  provider: RepositoryProvider
  url: string
  owner: string
  isActive: boolean
  lastScanDate?: string
  totalScans: number
  openIssues: number
  resolvedIssues: number
  connectedAt: string
}

export interface Scan {
  id: string
  repositoryId: string
  repositoryName: string
  frameworks: ComplianceFramework[]
  status: ScanStatus
  progress: number
  startedAt: string
  completedAt?: string
  totalViolations: number
  criticalCount: number
  highCount: number
  mediumCount: number
  lowCount: number
  infoCount: number
  complianceScore: number
}

export interface Violation {
  id: string
  scanId: string
  title: string
  description: string
  severity: ViolationSeverity
  framework: ComplianceFramework
  category: string
  filePath: string
  lineNumber: number
  codeSnippet: string
  recommendation: string
  cweId?: string
  cvssScore?: number
  affectedFrameworks: ComplianceFramework[]
  status: "open" | "in_progress" | "resolved" | "false_positive"
  assignedTo?: string
  createdAt: string
  updatedAt: string
}

export interface ComplianceBreakdown {
  framework: ComplianceFramework
  score: number
  totalChecks: number
  passedChecks: number
  failedChecks: number
  categories: {
    name: string
    score: number
    violations: number
  }[]
}

export interface Report {
  id: string
  name: string
  scanId: string
  repositoryName: string
  frameworks: ComplianceFramework[]
  generatedAt: string
  generatedBy: string
  format: "pdf" | "html" | "json"
  size: string
  status: "generating" | "ready" | "failed"
}

export interface DashboardStats {
  totalRepositories: number
  activeScans: number
  totalViolations: number
  complianceScore: number
  recentScans: Scan[]
  violationTrend: {
    date: string
    critical: number
    high: number
    medium: number
    low: number
  }[]
}
