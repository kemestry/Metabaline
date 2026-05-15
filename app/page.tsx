import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DisclaimerBanner } from "@/components/ui/disclaimer-banner";

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
      <section className="grid flex-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.32em] text-accent">Metabolic alignment</p>
          <div className="space-y-4">
            <h1 className="max-w-3xl font-serif text-5xl leading-tight text-text sm:text-6xl">
              See meals, supplements, and health data in calmer context.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted">
              Metabaline helps people upload what they are seeing and receive educational AI insight about patterns, timing, and alignment without clinical overwhelm.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/signup">Create account</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/login">Log in</Link>
            </Button>
          </div>
          <DisclaimerBanner />
        </div>
        <Card className="grid gap-4 bg-gradient-to-br from-panel to-glow">
          <div className="rounded-[24px] border border-line bg-canvas/40 p-5">
            <p className="text-sm text-muted">Recent meal insight</p>
            <h2 className="mt-2 text-xl font-semibold text-text">Balanced meal pattern detected</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Protein, fiber, and slower-digesting carbs appeared to be present, which can support steadier energy for some people.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-line bg-panelSoft p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-accent">Coach</p>
              <p className="mt-3 text-sm text-muted">
                Ask follow-up questions based on your latest uploads and preferences.
              </p>
            </div>
            <div className="rounded-[24px] border border-line bg-panelSoft p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-accent">History</p>
              <p className="mt-3 text-sm text-muted">
                Review patterns over time without health scores or calorie pressure.
              </p>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
}
