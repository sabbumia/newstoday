"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface SearchPopupContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const SearchPopupContext = createContext<SearchPopupContextValue | null>(null);

export function SearchPopupProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return <SearchPopupContext.Provider value={value}>{children}</SearchPopupContext.Provider>;
}

export function useSearchPopup() {
  const ctx = useContext(SearchPopupContext);
  if (!ctx) throw new Error("useSearchPopup must be used within SearchPopupProvider");
  return ctx;
}
