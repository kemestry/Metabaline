import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { goalOptions, trainingDayOptions } from "@/lib/constants";

export default function OnboardingPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Onboarding"
        title="Build your alignment profile"
        description="Fasting stays optional. If it is not relevant for the user, the product should step back from it."
      />
      <div className="grid gap-5">
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-text">Step 1. Welcome</h2>
          <p className="text-sm text-muted">
            Metabaline helps you understand how food, habits, and health data connect to your metabolic alignment.
          </p>
        </Card>
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-text">Step 2. Goals</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {goalOptions.map((goal) => (
              <label key={goal} className="rounded-3xl border border-line bg-panelSoft px-4 py-3 text-sm text-text">
                <input className="mr-3" type="checkbox" />
                {goal}
              </label>
            ))}
          </div>
        </Card>
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-text">Step 3. Lifestyle details</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm text-muted">
              Wake time
              <input className="mt-2 h-12 w-full rounded-2xl border border-line bg-panelSoft px-4 text-text" type="time" />
            </label>
            <label className="text-sm text-muted">
              Sleep time
              <input className="mt-2 h-12 w-full rounded-2xl border border-line bg-panelSoft px-4 text-text" type="time" />
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            {trainingDayOptions.map((day) => (
              <button key={day} className="rounded-full border border-line px-4 py-2 text-sm text-muted" type="button">
                {day}
              </button>
            ))}
          </div>
        </Card>
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-text">Step 4. Fasting preference</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <button className="rounded-3xl border border-accent bg-glow p-4 text-left text-text" type="button">
              Yes, show it when relevant
            </button>
            <button className="rounded-3xl border border-line bg-panelSoft p-4 text-left text-text" type="button">
              No, keep it out of the way
            </button>
          </div>
        </Card>
      </div>
      <div className="flex justify-end">
        <Button>Finish onboarding</Button>
      </div>
    </AppShell>
  );
}
