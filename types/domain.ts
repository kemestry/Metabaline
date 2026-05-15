export type UploadType = "meal" | "bloodwork" | "supplement";
export type Tier = "free" | "pro";
export type ProcessingStatus = "queued" | "processing" | "complete" | "error";
export type MessageRole = "user" | "assistant";

export interface UserProfile {
  userId: string;
  goals: string[];
  wakeTime: string;
  sleepTime: string;
  trainingDays: string[];
  fastingEnabled: boolean;
}

export interface UploadRecord {
  id: string;
  userId: string;
  uploadType: UploadType;
  fileUrl: string;
  filePath: string;
  userNote?: string;
  processingStatus: ProcessingStatus;
  createdAt: string;
}

export interface AnalysisRecord {
  id: string;
  uploadId: string;
  userId: string;
  summary: {
    detected: string;
    whyItMatters: string;
    considerations: string;
    nextStep: string;
  };
  context: string;
  extractedText: string;
  disclaimerShown: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  role: MessageRole;
  content: string;
  createdAt: string;
}
