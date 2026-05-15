"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ChatComposer() {
  return (
    <div className="surface rounded-[28px] p-3">
      <div className="mb-3 flex flex-wrap gap-2">
        {["What patterns do you see?", "Could this affect energy?", "Anything to watch gently?"].map(
          (chip) => (
            <button
              key={chip}
              className="rounded-full border border-line px-3 py-2 text-xs text-muted transition hover:border-accent hover:text-text"
              type="button"
            >
              {chip}
            </button>
          )
        )}
      </div>
      <div className="flex gap-3">
        <Input className="flex-1" placeholder="Ask about meals, supplements, or patterns over time." />
        <Button>Send</Button>
      </div>
    </div>
  );
}
