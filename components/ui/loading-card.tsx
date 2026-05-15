import { Card } from "@/components/ui/card";

export function LoadingCard() {
  return (
    <Card className="space-y-3">
      <div className="h-3 w-24 animate-pulse rounded-full bg-line" />
      <div className="h-5 w-2/3 animate-pulse rounded-full bg-line" />
      <div className="h-20 animate-pulse rounded-[24px] bg-line" />
    </Card>
  );
}
