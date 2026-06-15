"use client";

import { useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { useApp } from "@/context/AppContext";
import { routes } from "@/data/navigation";

export default function ChatPage() {
  const { chatMessages, sendChatMessage, user } = useApp();
  const [input, setInput] = useState("");

  return (
    <FeaturePage
      {...pageMeta.chat}
      cta={{ label: "Visit Forum", href: routes.forum }}
      secondaryCta={{ label: "Play Slots", href: routes.lobby }}
      showOddsToggle={false}
      cards={[
        { title: "Online Now", value: "248", desc: "Demo players in the lounge", image: pageMeta.chat.image },
        { title: "Big Wins Today", value: "1.2K", desc: "Win alerts posted in chat" },
        { title: "Your Status", value: user ? "Member" : "Guest", desc: user?.displayName ?? "Sign in to save history" },
      ]}
    >
      <div className="mx-4 max-w-2xl lg:mx-6">
        <div className="casino-card flex h-[420px] flex-col overflow-hidden">
          <div className="flex-1 space-y-3 overflow-y-auto p-4 scrollbar-thin">
            {chatMessages.map((m, i) => (
              <div key={`${m.user}-${i}`} className="rounded-lg bg-surface-hover/80 px-3 py-2">
                <p className="text-[10px] font-bold uppercase text-brand-orange">{m.user} · {m.time}</p>
                <p className="text-sm">{m.msg}</p>
              </div>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-border p-3"
            onSubmit={(e) => {
              e.preventDefault();
              sendChatMessage(input);
              setInput("");
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Say something..."
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-[#d4af37]/40"
            />
            <button type="submit" className="btn-gold rounded-lg px-4 py-2 text-xs font-black uppercase">
              Send
            </button>
          </form>
        </div>
      </div>
    </FeaturePage>
  );
}
