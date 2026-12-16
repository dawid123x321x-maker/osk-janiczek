"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { EnrollSheet } from "./enroll-sheet";

type Ctx = { open: () => void; close: () => void; isOpen: boolean };
const EnrollContext = createContext<Ctx | null>(null);

export function EnrollProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, close, isOpen }), [open, close, isOpen]);
  return (
    <EnrollContext.Provider value={value}>
      {children}
      <EnrollSheet open={isOpen} onClose={close} />
    </EnrollContext.Provider>
  );
}

export function useEnroll() {
  const ctx = useContext(EnrollContext);
  if (!ctx) throw new Error("useEnroll must be used inside EnrollProvider");
  return ctx;
}
