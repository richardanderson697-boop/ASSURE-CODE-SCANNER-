// Input validation utilities

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidPassword(password: string): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters")
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter")
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter")
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number")
  }
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    errors.push("Password must contain at least one special character")
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function isValidGitHubUrl(url: string): boolean {
  return /^https:\/\/github\.com\/[\w-]+\/[\w-]+$/.test(url)
}

export function isValidGitLabUrl(url: string): boolean {
  return /^https:\/\/gitlab\.com\/[\w-]+\/[\w-]+$/.test(url)
}

export function isValidBitbucketUrl(url: string): boolean {
  return /^https:\/\/bitbucket\.org\/[\w-]+\/[\w-]+$/.test(url)
}

export function validateRepositoryUrl(
  url: string,
  provider: "github" | "gitlab" | "bitbucket",
): { valid: boolean; error?: string } {
  if (!isValidUrl(url)) {
    return { valid: false, error: "Invalid URL format" }
  }

  let isValid = false
  switch (provider) {
    case "github":
      isValid = isValidGitHubUrl(url)
      break
    case "gitlab":
      isValid = isValidGitLabUrl(url)
      break
    case "bitbucket":
      isValid = isValidBitbucketUrl(url)
      break
  }

  if (!isValid) {
    return {
      valid: false,
      error: `Invalid ${provider} repository URL format`,
    }
  }

  return { valid: true }
}
