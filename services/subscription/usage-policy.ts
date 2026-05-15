import type { UploadType } from "@/types/domain";

export function canShowUpgradeCta({
  placement,
  uploadType,
  lastPromptedAt
}: {
  placement: "analysis" | "progress" | "settings" | "chat";
  uploadType?: UploadType;
  lastPromptedAt?: number;
}) {
  if (placement === "progress" || placement === "settings") {
    return true;
  }

  if (placement === "analysis" && uploadType === "bloodwork") {
    return false;
  }

  if (placement === "chat" && lastPromptedAt && Date.now() - lastPromptedAt < 1000 * 60 * 60 * 12) {
    return false;
  }

  return true;
}

export function getFreeTierLimits() {
  return {
    chatMessagesPerPeriod: 20,
    analysesPerPeriod: 15
  };
}
