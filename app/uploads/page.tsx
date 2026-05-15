import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { UploadCard } from "@/components/uploads/upload-card";
import type { UploadRecord } from "@/types/domain";

const uploads: UploadRecord[] = [
  {
    id: "1",
    userId: "demo",
    uploadType: "meal",
    fileUrl: "",
    filePath: "",
    userNote: "Lunch after training.",
    processingStatus: "complete",
    createdAt: "Today"
  },
  {
    id: "2",
    userId: "demo",
    uploadType: "supplement",
    fileUrl: "",
    filePath: "",
    userNote: "Magnesium label.",
    processingStatus: "processing",
    createdAt: "Yesterday"
  }
];

export default function UploadsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="History"
        title="Your recent uploads"
        description="Uploads, processing state, and saved notes should be easy to review over time."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {uploads.map((upload) => (
          <UploadCard key={upload.id} upload={upload} />
        ))}
      </div>
    </AppShell>
  );
}
