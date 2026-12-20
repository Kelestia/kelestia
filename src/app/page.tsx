import { Arrival } from "@/components/prologue/Arrival";
import { Fragments } from "@/components/prologue/Fragments";
import { Horizon } from "@/components/prologue/Horizon";
import { Invitation } from "@/components/prologue/Invitation";
import { SomethingExists } from "@/components/prologue/SomethingExists";
import { TheUnseen } from "@/components/prologue/TheUnseen";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: site.name,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Arrival />
      <SomethingExists />
      <TheUnseen />
      <Fragments />
      <Horizon />
      <Invitation />
    </>
  );
}
