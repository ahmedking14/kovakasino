"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";

export function FloatingChat() {
  const { chatExpanded, setChatExpanded, chatMessages, sendChatMessage } = useApp();
  const [input, setInput] = useState("");

  return (
    <>
      <AnimatePresence>
        {chatExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-4 z-50 flex h-[380px] w-[320px] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse-neon" />
                <span className="text-sm font-bold">Live Chat</span>
              </div>
              <button onClick={() => setChatExpanded(false)} className="text-muted hover:text-foreground">
                ✕
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-3 scrollbar-thin">
              {chatMessages.map((m, i) => (
                <div key={i} className="text-xs">
                  <span className="font-bold text-brand-green">{m.user}</span>
                  <span className="ml-2 text-muted-dark">{m.time}</span>
                  <p className="mt-0.5 text-muted">{m.msg}</p>
                </div>
              ))}
            </div>
            <form
              className="border-t border-border p-3"
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage(input);
                setInput("");
              }}
            >
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Send message..."
                  className="flex-1 rounded-lg border border-border bg-surface-card px-3 py-2 text-xs outline-none"
                />
                <button type="submit" className="rounded-lg bg-brand-orange px-3 text-xs font-bold text-white">
                  Send
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setChatExpanded(!chatExpanded)}
        className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange text-lg shadow-lg hover:scale-105"
        aria-label="Toggle chat"
      >
        💬
      </button>
      {!chatExpanded && (
        <p className="fixed bottom-1 left-1/2 z-40 -translate-x-1/2 text-[10px] text-muted-dark">
          No messages yet — tap to start chatting
        </p>
      )}
    </>
  );
}
