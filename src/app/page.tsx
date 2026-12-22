import { SiteFooter } from "@/components/layout/SiteFooter";
import { Arrival } from "@/components/prologue/Arrival";
import { BeforeYouStepIn } from "@/components/prologue/BeforeYouStepIn";
import { Dispatches } from "@/components/prologue/Dispatches";
import { Fragments } from "@/components/prologue/Fragments";
import { Glimpses } from "@/components/prologue/Glimpses";
import { Horizon } from "@/components/prologue/Horizon";
import { Invitation } from "@/components/prologue/Invitation";
import { Preface } from "@/components/prologue/Preface";
import { SomethingExists } from "@/components/prologue/SomethingExists";
import { TheUnseen } from "@/components/prologue/TheUnseen";
import { WhatIsKelestia } from "@/components/prologue/WhatIsKelestia";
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
      <WhatIsKelestia />
      <Preface />
      <SomethingExists />
      <TheUnseen />
      <Glimpses />
      <Fragments />
      <Dispatches />
      <BeforeYouStepIn />
      <Horizon />
      <Invitation />
      <SiteFooter />
    </>
  );
}
