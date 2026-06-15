import { LegalPage } from "@/components/pages/LegalPage";
import { pageMeta } from "@/data/pageMeta";

export const metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <LegalPage
      meta={pageMeta.accessibility}
      sections={[
        {
          heading: "Our Commitment",
          body: "BetMetrix aims to provide keyboard-navigable interfaces, sufficient color contrast on primary text, and semantic HTML structure across all pages.",
        },
        {
          heading: "Keyboard Navigation",
          body: "All primary navigation, modals, filters, and form controls are reachable via keyboard. Focus states are visible on interactive elements.",
        },
        {
          heading: "Motion Preferences",
          body: "Decorative animations respect prefers-reduced-motion where supported. Essential UI feedback remains available without motion.",
        },
        {
          heading: "Feedback",
          body: "If you encounter an accessibility barrier, contact us via the Contact Support page and we will work to address it.",
        },
      ]}
    />
  );
}
