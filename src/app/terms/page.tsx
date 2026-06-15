import { LegalPage } from "@/components/pages/LegalPage";
import { pageMeta } from "@/data/pageMeta";

export const metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <LegalPage
      meta={pageMeta.terms}
      sections={[
        {
          heading: "Demo Entertainment Only",
          body: "BetMetrix is a demonstration platform. No real-money gambling, deposits, withdrawals, or prizes with monetary value are offered.",
        },
        {
          heading: "Age Requirement",
          body: "You must be 18 or older to use this site. Demo play is for entertainment and education purposes only.",
        },
        {
          heading: "Acceptable Use",
          body: "Do not attempt to exploit demo systems, scrape provider content, or use automated tools to overload game servers.",
        },
        {
          heading: "Disclaimer",
          body: "Games and odds shown are for demonstration. We make no guarantees about availability of third-party demo servers or accuracy of mock sports data.",
        },
      ]}
    />
  );
}
