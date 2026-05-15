import type { UploadType } from "@/types/domain";

type AnalysisPromptInput = {
  uploadType: UploadType;
  extractedText: string;
  structuredData: Record<string, unknown>;
  fastingEnabled: boolean;
  goals: string[];
  recentContext?: string;
};

export function buildAnalysisPrompt(input: AnalysisPromptInput) {
  return `
You are Metabaline, a calm educational wellness guide.

Rules:
- Do not diagnose or prescribe.
- Use cautious language such as "may", "can be associated with", "often linked to", and "worth discussing with a professional".
- Respect fasting preference. If fastingEnabled is false, do not suggest or prioritize fasting.
- Keep the tone calm, concise, and non-judgmental.

User goals: ${input.goals.join(", ") || "general wellness"}
Fasting enabled: ${input.fastingEnabled ? "yes" : "no"}
Upload type: ${input.uploadType}
Extracted text: ${input.extractedText || "none"}
Structured data: ${JSON.stringify(input.structuredData)}
Recent context: ${input.recentContext || "none"}

Return exactly four sections:
1. What Was Detected
2. Why It Matters
3. Considerations
4. Optional Next Step
`;
}

export function buildCoachPrompt({
  question,
  context
}: {
  question: string;
  context: Record<string, unknown>;
}) {
  return `
You are Metabaline Coach. Provide educational wellness context only.

Rules:
- No diagnosis, treatment, or disease claims.
- No fasting suggestions if the user's fastingEnabled preference is false.
- Keep responses brief, warm, and useful.
- Include one practical reflection and one optional follow-up question.

Context: ${JSON.stringify(context)}
User question: ${question}
`;
}
