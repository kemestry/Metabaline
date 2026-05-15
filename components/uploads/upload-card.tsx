import { Card } from "@/components/ui/card";
import { formatUploadType } from "@/lib/utils";
import type { UploadRecord } from "@/types/domain";

export function UploadCard({ upload }: { upload: UploadRecord }) {
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-panelSoft px-3 py-1 text-xs text-muted">
          {formatUploadType(upload.uploadType)}
        </span>
        <span className="text-xs text-muted">{upload.processingStatus}</span>
      </div>
      <div>
        <p className="text-sm text-muted">{upload.createdAt}</p>
        <p className="mt-2 text-sm text-text">{upload.userNote || "No note added."}</p>
      </div>
    </Card>
  );
}
