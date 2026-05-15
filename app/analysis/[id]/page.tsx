import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { AnalysisResultCard } from "@/components/analysis/analysis-result-card";
import { DisclaimerBanner } from "@/components/ui/disclaimer-banner";

export default function AnalysisPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Analysis"
        title="Structured insight"
        description="Analysis stays digestible: what was detected, why it matters, considerations, and an optional next step."
      />
      <AnalysisResultCard />
      <DisclaimerBanner sensitive />
    </AppShell>
  );
}
