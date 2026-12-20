import { DiscordSanctuary } from "@/components/discord/DiscordSanctuary";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kelestia Discord",
  description:
    "The gathering place for early travelers while the Kelestia multiverse is still unfolding.",
  path: "/discord/",
});

export default function DiscordPage() {
  return <DiscordSanctuary />;
}
