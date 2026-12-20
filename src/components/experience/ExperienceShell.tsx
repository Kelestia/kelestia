"use client";

import { DiscoveryProvider } from "@/components/experience/DiscoveryProvider";
import { StarlightCursor } from "@/components/experience/StarlightCursor";
import { EntranceVeil } from "@/components/prologue/EntranceVeil";
import { PrologueNav } from "@/components/prologue/PrologueNav";

export function ExperienceShell({ children }: { children: React.ReactNode }) {
  return (
    <DiscoveryProvider>
      <StarlightCursor />
      <EntranceVeil />
      <PrologueNav />
      <main id="main" className="relative">
        {children}
      </main>
    </DiscoveryProvider>
  );
}
