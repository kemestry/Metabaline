import { FieldValue } from "firebase-admin/firestore";

import { getAdminDb } from "@/lib/firebase/admin";

export async function createUploadDocument(input: Record<string, unknown>) {
  const ref = getAdminDb().collection("uploads").doc();
  await ref.set({
    ...input,
    createdAt: FieldValue.serverTimestamp()
  });
  return ref.id;
}

export async function appendMessages(userId: string, messages: { role: string; content: string }[]) {
  const batch = getAdminDb().batch();
  messages.forEach((message) => {
    const ref = getAdminDb().collection("messages").doc();
    batch.set(ref, {
      userId,
      ...message,
      createdAt: FieldValue.serverTimestamp()
    });
  });
  await batch.commit();
}

export async function getRecentContext(userId: string) {
  const [profileSnap, uploadsSnap, analysesSnap, messagesSnap] = await Promise.all([
    getAdminDb().collection("profiles").where("userId", "==", userId).limit(1).get(),
    getAdminDb().collection("uploads").where("userId", "==", userId).orderBy("createdAt", "desc").limit(3).get(),
    getAdminDb().collection("analyses").where("userId", "==", userId).orderBy("createdAt", "desc").limit(3).get(),
    getAdminDb().collection("messages").where("userId", "==", userId).orderBy("createdAt", "desc").limit(6).get()
  ]);

  return {
    profile: profileSnap.docs[0]?.data() ?? null,
    uploads: uploadsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
    analyses: analysesSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
    messages: messagesSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  };
}
