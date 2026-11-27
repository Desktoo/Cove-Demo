"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { MenuItem } from "@/data/menu";

export interface TrayEntry {
  item: MenuItem;
  qty: number;
}

interface OrderTrayContextValue {
  entries: TrayEntry[];
  isOpen: boolean;
  totalCount: number;
  totalPrice: number;
  openTray: () => void;
  closeTray: () => void;
  addItem: (item: MenuItem) => void;
  decrementItem: (id: string) => void;
  clearTray: () => void;
  getQty: (id: string) => number;
}

const OrderTrayContext = createContext<OrderTrayContextValue | null>(null);

export function OrderTrayProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<TrayEntry[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const openTray = useCallback(() => setIsOpen(true), []);
  const closeTray = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((item: MenuItem) => {
    setEntries((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, qty: e.qty + 1 } : e
        );
      }
      return [...prev, { item, qty: 1 }];
    });
  }, []);

  const decrementItem = useCallback((id: string) => {
    setEntries((prev) =>
      prev
        .map((e) => (e.item.id === id ? { ...e, qty: e.qty - 1 } : e))
        .filter((e) => e.qty > 0)
    );
  }, []);

  const clearTray = useCallback(() => setEntries([]), []);

  const getQty = useCallback(
    (id: string) => entries.find((e) => e.item.id === id)?.qty ?? 0,
    [entries]
  );

  const totalCount = useMemo(
    () => entries.reduce((sum, e) => sum + e.qty, 0),
    [entries]
  );

  const totalPrice = useMemo(
    () => entries.reduce((sum, e) => sum + e.item.price * e.qty, 0),
    [entries]
  );

  return (
    <OrderTrayContext.Provider
      value={{
        entries,
        isOpen,
        totalCount,
        totalPrice,
        openTray,
        closeTray,
        addItem,
        decrementItem,
        clearTray,
        getQty,
      }}
    >
      {children}
    </OrderTrayContext.Provider>
  );
}

export function useOrderTray() {
  const ctx = useContext(OrderTrayContext);
  if (!ctx) {
    throw new Error("useOrderTray must be used within OrderTrayProvider");
  }
  return ctx;
}
