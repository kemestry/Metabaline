import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { ProfileInfoCard } from "@/components/settings/profile-info-card";
import { SettingsRow } from "@/components/settings/settings-row";
import { DisclaimerBanner } from "@/components/ui/disclaimer-banner";

export default function SettingsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Settings"
        title="Profile, privacy, and plan"
        description="Settings include fasting preference, subscription status, account controls, and data handling."
      />
      <div className="grid gap-5">
        <ProfileInfoCard />
        <div className="surface rounded-[28px] p-5">
          <div className="grid gap-3">
            <SettingsRow label="Fasting preference" description="Hide or show fasting-related guidance." value="Enabled" />
            <SettingsRow label="Subscription" description="Monthly or yearly plan details." value="Free" />
            <SettingsRow label="Privacy" description="Review disclaimer and data policies." />
            <SettingsRow label="Delete data" description="Request deletion of uploads and account records." />
            <SettingsRow label="Log out" description="End the current session." />
          </div>
        </div>
        <DisclaimerBanner />
      </div>
    </AppShell>
  );
}
