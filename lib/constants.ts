import type { UploadType } from "@/types/domain";

export const uploadTypes: { value: UploadType; label: string; helper: string }[] = [
  {
    value: "meal",
    label: "Meal",
    helper: "Meals, snacks, or drinks for balance-aware feedback."
  },
  {
    value: "bloodwork",
    label: "Blood work",
    helper: "Sensitive results handled with gentler educational framing."
  },
  {
    value: "supplement",
    label: "Supplement",
    helper: "Labels, bottles, or stacks for context and overlap awareness."
  }
];

export const goalOptions = [
  "Better energy",
  "Improve eating habits",
  "Metabolic health",
  "Recovery",
  "General wellness"
];

export const trainingDayOptions = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
