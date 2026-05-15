import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { CtaCard } from "@/components/dashboard/cta-card";
import { InsightCard } from "@/components/dashboard/insight-card";

export default function ProgressPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Progress"
        title="Patterns, not scores"
        description="Focus on what has been showing up recently, with room for qualitative trends and longer-term reflection."
      />
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-5">
          <InsightCard
            tag="Pattern"
            title="Protein appears more consistent at lunch"
            body="That pattern can be associated with steadier afternoon energy for some people, especially when paired with fiber."
          />
          <InsightCard
            tag="Theme"
            title="Supplement timing may be worth exploring"
            body="A few uploads and chat questions point toward sleep and timing. That is a useful thread to revisit with context."
          />
        </div>
        <CtaCard />
      </div>
    </AppShell>
  );
}
