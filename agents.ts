import { generateText, generateObject } from "ai"
import { z } from "zod"

// Schema for code analysis output
const ViolationSchema = z.object({
  severity: z.enum(["critical", "high", "medium", "low", "info"]),
  category: z.string(),
  message: z.string(),
  line_start: z.number(),
  line_end: z.number(),
  confidence: z.number().min(0).max(1),
  remediation_suggestion: z.string(),
})

const CodeAnalysisSchema = z.object({
  violations: z.array(ViolationSchema),
  summary: z.string(),
  overall_risk_score: z.number().min(0).max(10),
})

/**
 * Security Analysis Agent
 * Analyzes code for security vulnerabilities and compliance violations
 */
export async function securityAnalysisAgent(
  code: string,
  filePath: string,
  language: string,
  complianceRules: Array<{
    rule_id: string
    title: string
    description: string
    severity: string
    category: string
  }>,
) {
  const prompt = `You are a senior security engineer analyzing code for compliance and security violations.

File: ${filePath}
Language: ${language}

Code to analyze:
\`\`\`${language}
${code}
\`\`\`

Compliance Rules to check against:
${complianceRules
  .map(
    (rule) => `
- ${rule.title} (${rule.rule_id})
  Severity: ${rule.severity}
  Category: ${rule.category}
  Description: ${rule.description}
`,
  )
  .join("\n")}

Analyze this code for:
1. Security vulnerabilities (SQL injection, XSS, hardcoded secrets, insecure crypto, etc.)
2. Compliance violations based on the provided rules
3. Authentication and authorization flaws
4. Data exposure risks
5. Insecure configurations

For each violation found, provide:
- Exact line numbers where the issue occurs
- Severity level and confidence score (0-1)
- Clear explanation of the issue
- Specific remediation steps

Be thorough but avoid false positives. Only report real security and compliance issues.`

  try {
    const result = await generateObject({
      model: "openai/gpt-4o",
      schema: CodeAnalysisSchema,
      prompt,
    })

    return result.object
  } catch (error) {
    console.error("[v0] Security analysis agent error:", error)
    throw error
  }
}

/**
 * Compliance Mapping Agent
 * Maps detected vulnerabilities to specific compliance requirements
 */
export async function complianceMappingAgent(
  violation: any,
  frameworks: Array<{ code: string; name: string }>,
  allRules: Array<{
    framework_id: string
    rule_id: string
    title: string
    description: string
  }>,
) {
  const prompt = `You are a compliance expert mapping security violations to regulatory requirements.

Violation Details:
- Severity: ${violation.severity}
- Category: ${violation.category}
- Description: ${violation.message}

Active Compliance Frameworks:
${frameworks.map((f) => `- ${f.name} (${f.code})`).join("\n")}

Available Rules:
${allRules
  .slice(0, 20)
  .map((rule) => `- ${rule.rule_id}: ${rule.title}`)
  .join("\n")}

Determine which compliance rules this violation maps to. Consider:
- Direct rule matches based on category and description
- Indirect compliance implications
- Multi-framework applicability

Return the rule IDs that this violation relates to.`

  try {
    const result = await generateText({
      model: "openai/gpt-4o",
      prompt,
    })

    // Parse the response to extract rule IDs
    return result.text
  } catch (error) {
    console.error("[v0] Compliance mapping agent error:", error)
    throw error
  }
}

/**
 * Remediation Agent
 * Provides detailed, context-aware remediation guidance
 */
export async function remediationAgent(violation: any, codeContext: string, language: string, framework: string) {
  const prompt = `You are a senior developer providing remediation guidance for a security violation.

Violation:
- Severity: ${violation.severity}
- Issue: ${violation.message}
- Category: ${violation.category}

Code Context:
\`\`\`${language}
${codeContext}
\`\`\`

Framework: ${framework}
Language: ${language}

Provide:
1. Step-by-step remediation instructions
2. Code examples showing the secure implementation
3. Testing recommendations
4. References to relevant documentation

Be specific to this codebase and framework. Provide working code examples.`

  try {
    const result = await generateText({
      model: "openai/gpt-4o",
      prompt,
    })

    return result.text
  } catch (error) {
    console.error("[v0] Remediation agent error:", error)
    throw error
  }
}

/**
 * Code Context Retrieval Agent (RAG)
 * Finds related code snippets to provide context for analysis
 */
export async function contextRetrievalAgent(query: string, repositoryId: string, supabase: any) {
  // In a real implementation, this would:
  // 1. Generate embeddings for the query
  // 2. Perform vector similarity search
  // 3. Return relevant code chunks

  // For now, return a placeholder implementation
  const { data: embeddings } = await supabase
    .from("code_embeddings")
    .select("*")
    .eq("repository_id", repositoryId)
    .limit(5)

  return embeddings || []
}
