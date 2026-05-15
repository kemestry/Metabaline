import { Card } from "@/components/ui/card";

export function InsightCard({
  title,
  body,
  tag
}: {
  title: string;
  body: string;
  tag: string;
}) {
  return (
    <Card className="space-y-3">
      <span className="inline-flex rounded-full bg-accentSoft px-3 py-1 text-xs font-medium text-accent">
        {tag}
      </span>
      <div>
        <h3 className="text-lg font-medium text-text">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
      </div>
    </Card>
  );
}
