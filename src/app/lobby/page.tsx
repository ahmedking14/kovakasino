import { Suspense } from "react";
import { LobbyClient } from "@/components/lobby/LobbyClient";

export const metadata = {
  title: "Lobby",
  description: "Browse and play premium demo slots.",
};

export default function LobbyPage() {
  return (
    <Suspense fallback={<div className="p-8 text-muted">Loading lobby...</div>}>
      <LobbyClient />
    </Suspense>
  );
}
