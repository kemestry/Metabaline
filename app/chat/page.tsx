import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { ChatBubble } from "@/components/chat/chat-bubble";
import { ChatComposer } from "@/components/chat/chat-composer";
import { DisclaimerBanner } from "@/components/ui/disclaimer-banner";
import type { ChatMessage } from "@/types/domain";

const messages: ChatMessage[] = [
  {
    id: "1",
    userId: "demo",
    role: "assistant",
    content: "Your recent uploads suggest you are leaning toward more balanced meals in the afternoon. That may help with steadier energy. How have those meals felt afterward?",
    createdAt: "Now"
  },
  {
    id: "2",
    userId: "demo",
    role: "user",
    content: "Could the supplement stack be affecting sleep?",
    createdAt: "Now"
  }
];

export default function ChatPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Coach"
        title="Context-aware coach chat"
        description="Coach responses should stay warm, concise, and grounded in recent uploads and profile preferences."
      />
      <div className="surface rounded-[32px] p-5">
        <div className="space-y-4">
          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}
        </div>
      </div>
      <ChatComposer />
      <DisclaimerBanner />
    </AppShell>
  );
}
