import { ChevronRight } from "lucide-react";

export function SettingsRow({
  label,
  description,
  value
}: {
  label: string;
  description: string;
  value?: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-3xl border border-line bg-panelSoft px-4 py-4">
      <div>
        <p className="text-sm font-medium text-text">{label}</p>
        <p className="mt-1 text-xs text-muted">{description}</p>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted">
        {value ? <span>{value}</span> : null}
        <ChevronRight className="h-4 w-4" />
      </div>
    </div>
  );
}
