"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { LocalizedText } from "@/data/siteConfig";

export interface OrderCartItem {
  id: string;
  productId: string;
  title: LocalizedText;
  image: string;
  quantity: string;
  size: string;
  paper: LocalizedText;
  finish: LocalizedText;
  note: string;
}

interface OrderCartContextValue {
  items: OrderCartItem[];
  totalItems: number;
  addItem: (item: Omit<OrderCartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, patch: Partial<Pick<OrderCartItem, "quantity" | "size" | "note">>) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "nomun-press-order-basket-v1";

const OrderCartContext = createContext<OrderCartContextValue | null>(null);

export function OrderCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<OrderCartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = useCallback((incoming: Omit<OrderCartItem, "id">) => {
    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (it) =>
          it.productId === incoming.productId &&
          it.size === incoming.size &&
          it.note === incoming.note
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        const currentQty = parseInt(next[existingIdx].quantity.replace(/\D/g, ""), 10);
        const addQty = parseInt(incoming.quantity.replace(/\D/g, ""), 10);
        next[existingIdx] = {
          ...next[existingIdx],
          quantity:
            !Number.isNaN(currentQty) && !Number.isNaN(addQty)
              ? String(currentQty + addQty)
              : incoming.quantity,
        };
        return next;
      }
      return [
        ...prev,
        {
          ...incoming,
          id: `${incoming.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateItem = useCallback(
    (id: string, patch: Partial<Pick<OrderCartItem, "quantity" | "size" | "note">>) => {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <OrderCartContext.Provider
      value={{
        items,
        totalItems: items.length,
        addItem,
        removeItem,
        updateItem,
        clearCart,
      }}
    >
      {children}
    </OrderCartContext.Provider>
  );
}

export function useOrderCart() {
  const ctx = useContext(OrderCartContext);
  if (!ctx) {
    throw new Error("useOrderCart must be used within OrderCartProvider");
  }
  return ctx;
}
