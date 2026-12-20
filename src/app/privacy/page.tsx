import { LegalDocument } from "@/components/legal/LegalDocument";
import { privacySections } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "How the Kelestia static site handles privacy: no accounts, no analytics cookies, and standard hosting logs.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <LegalDocument
      kicker="Privacy"
      title="Privacy"
      intro="This policy describes what kelestia.party does and does not collect. It is short because the site itself is simple."
      sections={privacySections}
    />
  );
}
