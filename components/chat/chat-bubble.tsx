import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types/domain";

export function ChatBubble({ message }: { message: ChatMessage }) {
  const isAssistant = message.role === "assistant";

  return (
    <div className={cn("flex", isAssistant ? "justify-start" : "justify-end")}>
      <div
        className={cn(
          "max-w-[85%] rounded-[28px] px-4 py-3 text-sm leading-6",
          isAssistant ? "bg-panel text-text" : "bg-accent text-canvas"
        )}
      >
        {message.content}
      </div>
    </div>
  );
}
