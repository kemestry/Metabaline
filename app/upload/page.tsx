import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { DisclaimerBanner } from "@/components/ui/disclaimer-banner";
import { UploadForm } from "@/components/uploads/upload-form";

export default function UploadPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Upload"
        title="Upload a meal, supplement, or blood work image"
        description="Make image capture central, easy, and calm. Notes stay optional."
      />
      <UploadForm />
      <DisclaimerBanner sensitive />
    </AppShell>
  );
}
