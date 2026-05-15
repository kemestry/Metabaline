import { Card } from "@/components/ui/card";

export function AnalysisResultCard() {
  return (
    <Card className="space-y-5">
      {[
        ["What Was Detected", "The system recognized a likely grain bowl with salmon, greens, avocado, and a higher-fiber base."],
        ["Why It Matters", "Meals with visible protein, fiber, and fats can support steadier energy and a slower glucose rise for some people."],
        ["Considerations", "Portion balance, timing, and what came before this meal can still shape how it feels in your day."],
        ["Optional Next Step", "Notice how your energy feels 1 to 2 hours later and whether this meal kept you satisfied."]
      ].map(([title, copy]) => (
        <section key={title} className="space-y-2">
          <h3 className="text-lg font-medium text-text">{title}</h3>
          <p className="text-sm leading-6 text-muted">{copy}</p>
        </section>
      ))}
    </Card>
  );
}
