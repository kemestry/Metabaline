import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { SubscriptionComparisonCard } from "@/components/ui/subscription-comparison-card";

export default function SubscribePage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Upgrade"
        title="Unlock deeper insight over time"
        description="Subscription prompts stay supportive and value-first. No upsell appears during onboarding or right after blood work analysis."
      />
      <SubscriptionComparisonCard />
      <div className="surface rounded-[28px] p-5">
        <p className="text-sm text-muted">
          Pro adds richer cross-context insights, longer history, and more generous coach access.
        </p>
        <div className="mt-4 flex gap-3">
          <Button>Choose monthly</Button>
          <Button variant="secondary">Choose yearly</Button>
        </div>
      </div>
    </AppShell>
  );
}
