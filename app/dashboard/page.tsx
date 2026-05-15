import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { CtaCard } from "@/components/dashboard/cta-card";
import { InsightCard } from "@/components/dashboard/insight-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { DisclaimerBanner } from "@/components/ui/disclaimer-banner";

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Dashboard"
        title="A calmer view of what has been showing up"
        description="Recent uploads, coach access, and alignment context stay in one place without turning fasting into the hero."
      />
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-5">
          <QuickActions />
          <div className="grid gap-5 md:grid-cols-2">
            <InsightCard
              tag="Recent insight"
              title="Steadier meal balance this week"
              body="Recent meals appear to include more visible protein and fiber pairings, which can be associated with steadier energy."
            />
            <InsightCard
              tag="Optional module"
              title="Fasting remains secondary"
              body="If enabled, fasting can appear as optional context, but the dashboard still centers uploads, patterns, and practical clarity."
            />
          </div>
        </div>
        <div className="grid gap-5">
          <CtaCard />
          <DisclaimerBanner />
        </div>
      </div>
    </AppShell>
  );
}
