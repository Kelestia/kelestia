import { LegalDocument } from "@/components/legal/LegalDocument";
import { termsSections } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms",
  description:
    "Plain-English terms for using the Kelestia prologue, original artwork, and external links.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <LegalDocument
      kicker="Site terms"
      title="Terms"
      intro="These notes explain how kelestia.party may be used. They are written in plain English and apply to this static prologue."
      sections={termsSections}
    />
  );
}
