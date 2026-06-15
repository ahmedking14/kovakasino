import { LegalPage } from "@/components/pages/LegalPage";
import { pageMeta } from "@/data/pageMeta";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      meta={pageMeta.privacy}
      sections={[
        {
          heading: "Local Storage Only",
          body: "BetMetrix stores demo account data, wallet balance, team picks, and preferences in your browser via localStorage and sessionStorage. Nothing is sent to our servers.",
        },
        {
          heading: "What We Collect",
          body: "We do not collect personal information on demo accounts unless you voluntarily enter an email in the signup form — which is stored locally only for display purposes.",
        },
        {
          heading: "Third-Party Games",
          body: "Demo slots load from Pragmatic Play and Hacksaw Gaming CDNs. Those providers may log standard connection data per their own policies when you launch a game iframe.",
        },
        {
          heading: "Your Control",
          body: "Clear site data in your browser settings to reset all demo progress, wallet balance, and saved preferences instantly.",
        },
      ]}
    />
  );
}
