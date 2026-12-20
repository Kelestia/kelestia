"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { TRACE_TOTAL } from "@/data/prologue";

type DiscoveryContextValue = {
  discoveredClues: string[];
  openedFragments: string[];
  traceCount: number;
  traceTotal: number;
  discoverClue: (id: string) => void;
  openFragment: (id: string) => void;
};

const DiscoveryContext = createContext<DiscoveryContextValue | null>(null);

export function DiscoveryProvider({ children }: { children: ReactNode }) {
  const [discoveredClues, setDiscoveredClues] = useState<string[]>([]);
  const [openedFragments, setOpenedFragments] = useState<string[]>([]);

  const discoverClue = useCallback((id: string) => {
    setDiscoveredClues((current) =>
      current.includes(id) ? current : [...current, id],
    );
  }, []);

  const openFragment = useCallback((id: string) => {
    setOpenedFragments((current) =>
      current.includes(id) ? current : [...current, id],
    );
  }, []);

  const value = useMemo(
    () => ({
      discoveredClues,
      openedFragments,
      traceCount: discoveredClues.length + openedFragments.length,
      traceTotal: TRACE_TOTAL,
      discoverClue,
      openFragment,
    }),
    [discoveredClues, openedFragments, discoverClue, openFragment],
  );

  return (
    <DiscoveryContext.Provider value={value}>{children}</DiscoveryContext.Provider>
  );
}

export function useDiscovery() {
  const context = useContext(DiscoveryContext);
  if (!context) {
    throw new Error("useDiscovery must be used within DiscoveryProvider");
  }
  return context;
}
