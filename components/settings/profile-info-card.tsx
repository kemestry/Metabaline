import { Card } from "@/components/ui/card";

export function ProfileInfoCard() {
  return (
    <Card>
      <h2 className="text-xl font-semibold text-text">Profile</h2>
      <dl className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
        <div>
          <dt>Goals</dt>
          <dd className="mt-1 text-text">Better energy, recovery</dd>
        </div>
        <div>
          <dt>Fasting preference</dt>
          <dd className="mt-1 text-text">Optional and currently enabled</dd>
        </div>
        <div>
          <dt>Wake time</dt>
          <dd className="mt-1 text-text">6:30 AM</dd>
        </div>
        <div>
          <dt>Sleep time</dt>
          <dd className="mt-1 text-text">10:30 PM</dd>
        </div>
      </dl>
    </Card>
  );
}
