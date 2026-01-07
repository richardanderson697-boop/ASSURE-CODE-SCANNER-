import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { securityAnalysisAgent, remediationAgent } from "@/lib/ai/agents"

/**
 * API Route: Analyze Code with AI
 * Uses agentic RAG to analyze code for compliance violations
 */
export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { scan_id, file_path, code, language } = body

    console.log("[v0] Analyzing file:", file_path)

    // Get scan and framework details
    const { data: scan } = await supabase
      .from("scans")
      .select("*, repository:repositories(*)")
      .eq("id", scan_id)
      .single()

    if (!scan) {
      return NextResponse.json({ error: "Scan not found" }, { status: 404 })
    }

    // Get compliance rules for the scan's frameworks
    const { data: rules } = await supabase.from("compliance_rules").select("*").in("framework_id", scan.framework_ids)

    if (!rules || rules.length === 0) {
      return NextResponse.json({ error: "No compliance rules found" }, { status: 400 })
    }

    // Run AI security analysis
    const analysis = await securityAnalysisAgent(code, file_path, language, rules)

    console.log("[v0] Analysis complete. Found", analysis.violations.length, "violations")

    // Store violations in database
    const violationsToInsert = []

    for (const violation of analysis.violations) {
      // Find matching rule (simplified - in production, use better matching)
      const matchingRule = rules.find((r) => r.category.toLowerCase() === violation.category.toLowerCase()) || rules[0] // Fallback to first rule

      // Get detailed remediation guidance
      const remediation = await remediationAgent(
        violation,
        code
          .split("\n")
          .slice(Math.max(0, violation.line_start - 5), violation.line_end + 5)
          .join("\n"),
        language,
        scan.repository.provider,
      )

      violationsToInsert.push({
        scan_id,
        rule_id: matchingRule.id,
        file_path,
        line_start: violation.line_start,
        line_end: violation.line_end,
        code_snippet: code
          .split("\n")
          .slice(violation.line_start - 1, violation.line_end)
          .join("\n"),
        severity: violation.severity,
        confidence: violation.confidence,
        category: violation.category,
        message: violation.message,
        ai_analysis: analysis.summary,
        remediation_suggestion: remediation,
        status: "open",
      })
    }

    // Insert violations
    if (violationsToInsert.length > 0) {
      const { error: insertError } = await supabase.from("violations").insert(violationsToInsert)

      if (insertError) {
        console.error("[v0] Error inserting violations:", insertError)
      }
    }

    // Update scan statistics
    const { data: scanStats } = await supabase
      .from("violations")
      .select("id", { count: "exact" })
      .eq("scan_id", scan_id)

    await supabase
      .from("scans")
      .update({
        violations_found: scanStats?.length || 0,
        files_scanned: (scan.files_scanned || 0) + 1,
      })
      .eq("id", scan_id)

    return NextResponse.json({
      success: true,
      violations: violationsToInsert,
      analysis_summary: analysis.summary,
      risk_score: analysis.overall_risk_score,
    })
  } catch (error) {
    console.error("[v0] Analysis error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 })
  }
}
