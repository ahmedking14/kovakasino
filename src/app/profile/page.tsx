"use client";

import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { useApp } from "@/context/AppContext";
import { useWallet } from "@/context/WalletContext";
import { formatCredits } from "@/context/WalletContext";
import { routes } from "@/data/navigation";

export default function ProfilePage() {
  const { user, signOut, openAuth, myTeams } = useApp();
  const { balance, sessionsPlayed, lastPlayed } = useWallet();

  if (!user) {
    return (
      <FeaturePage
        {...pageMeta.profile}
        description="Sign in to view your demo profile, wallet stats, and saved teams."
        cta={{ label: "Sign In", href: routes.profile }}
        onCtaClick={() => openAuth("signin")}
      >
        <div className="px-4 lg:px-6">
          <button onClick={() => openAuth("signin")} className="btn-gold rounded-xl px-6 py-3 text-sm uppercase">
            Sign In
          </button>
        </div>
      </FeaturePage>
    );
  }

  return (
    <FeaturePage
      {...pageMeta.profile}
      description={`Member since ${new Date(user.createdAt).toLocaleDateString()}. Demo account stored locally.`}
      cards={[
        { title: "Demo Balance", value: formatCredits(balance), desc: "Virtual credits for slot demos", image: pageMeta.vip.image },
        { title: "Sessions", value: String(sessionsPlayed), desc: lastPlayed ? `Last: ${lastPlayed}` : "No sessions yet" },
        { title: "My Teams", value: String(myTeams.length), desc: myTeams.join(", ") || "None selected" },
      ]}
    >
      <div className="px-4 lg:px-6">
        <p className="text-sm text-muted">{user.email}</p>
        <button onClick={signOut} className="mt-4 rounded-xl border border-border px-4 py-2 text-xs font-bold uppercase text-muted hover:text-foreground">
          Sign Out
        </button>
      </div>
    </FeaturePage>
  );
}
