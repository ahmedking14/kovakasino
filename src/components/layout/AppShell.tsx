"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScoresTicker } from "@/components/layout/ScoresTicker";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingChat } from "@/components/layout/FloatingChat";
import { FloatingSignup } from "@/components/layout/FloatingSignup";
import { AuthModal } from "@/components/shared/AuthModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPlayPage = pathname.startsWith("/play/");

  if (isPlayPage) {
    return (
      <>
        {children}
        <AuthModal />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0e17]">
      <SiteHeader />
      <ScoresTicker />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <main className="flex-1 overflow-y-auto">{children}</main>
          <SiteFooter />
        </div>
      </div>
      <FloatingChat />
      <FloatingSignup />
      <AuthModal />
    </div>
  );
}
