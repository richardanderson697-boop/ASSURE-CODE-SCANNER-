// Application configuration

export const config = {
  app: {
    name: "AssureCode",
    description: "Enterprise Code Compliance Platform",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  },
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
    timeout: 30000,
  },
  auth: {
    tokenKey: "assurecode_token",
    refreshTokenKey: "assurecode_refresh_token",
  },
  features: {
    enableMockData: process.env.NEXT_PUBLIC_ENABLE_MOCK_DATA === "true",
    enableDebugMode: process.env.NODE_ENV === "development",
  },
  limits: {
    maxRepositories: 50,
    maxScansPerDay: 100,
    maxFileSize: 10 * 1024 * 1024, // 10MB
  },
} as const
