# Metabaline Firestore Schema

Firebase replaced the earlier Supabase/Postgres draft. This schema is the source of truth for the scaffolded MVP.

## Collections

### `users/{uid}`
- `email: string`
- `tier: "free" | "pro"`
- `createdAt: timestamp`

### `profiles/{profileId}`
- `userId: string`
- `goals: string[]`
- `wakeTime: string`
- `sleepTime: string`
- `trainingDays: string[]`
- `fastingEnabled: boolean`
- `createdAt: timestamp`
- `updatedAt: timestamp`

### `uploads/{uploadId}`
- `userId: string`
- `uploadType: "meal" | "bloodwork" | "supplement"`
- `fileUrl: string`
- `filePath: string`
- `userNote?: string`
- `processingStatus: "queued" | "processing" | "complete" | "error"`
- `createdAt: timestamp`

### `analyses/{analysisId}`
- `uploadId: string`
- `userId: string`
- `summary: string`
- `context: string`
- `extractedText: string`
- `disclaimerShown: boolean`
- `createdAt: timestamp`

### `supplements/{supplementId}`
- `userId: string`
- `name: string`
- `dosage: string`
- `frequency: string`
- `sourceUploadId: string`
- `createdAt: timestamp`

### `messages/{messageId}`
- `userId: string`
- `role: "user" | "assistant"`
- `content: string`
- `relatedUploadId?: string`
- `createdAt: timestamp`

### `subscriptions/{subscriptionId}`
- `userId: string`
- `stripeCustomerId: string`
- `plan: "monthly" | "yearly"`
- `status: string`
- `currentPeriodEnd?: timestamp`
- `updatedAt: timestamp`

### `usage/{userId}`
- `chatCountThisPeriod: number`
- `uploadAnalysisCountThisPeriod: number`
- `updatedAt: timestamp`

## Suggested Indexes

- `uploads`: `userId ASC, createdAt DESC`
- `analyses`: `userId ASC, createdAt DESC`
- `messages`: `userId ASC, createdAt DESC`
- `subscriptions`: `userId ASC`
- `profiles`: `userId ASC`

## Security Rules Intent

- Users can read and write only their own documents.
- Storage paths should be scoped under `uploads/{userId}/...`.
- Admin-only operations should handle AI analysis, usage counters, and Stripe webhooks.
