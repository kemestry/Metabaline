const diagnosisPatterns = [
  /\byou have\b/i,
  /\bdiagnos/i,
  /\btreatment plan\b/i,
  /\bprescribe\b/i,
  /\bcure\b/i
];

export const standardDisclaimer =
  "Insights are educational only and not medical advice. Always consult a qualified healthcare professional for medical decisions.";

export function sanitizeAiOutput(text: string, { sensitive = false }: { sensitive?: boolean } = {}) {
  let safe = text;

  diagnosisPatterns.forEach((pattern) => {
    safe = safe.replace(pattern, "it may be worth discussing");
  });

  if (!safe.includes(standardDisclaimer) && sensitive) {
    safe = `${safe}\n\n${standardDisclaimer}`;
  }

  return safe;
}

export function shouldMentionFasting(fastingEnabled: boolean) {
  return fastingEnabled;
}
