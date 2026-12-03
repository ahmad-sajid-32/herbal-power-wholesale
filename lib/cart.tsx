"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

/**
 * Front-end cart state — the single source of truth for the whole app.
 *
 * Items are just { slug, qty } pairs; product data (name, price, image)
 * always comes from the catalog adapter, never from the cart. State lives
 * in a tiny external store read through useSyncExternalStore and is
 * persisted to localStorage ("hp-cart-v1"). The server snapshot is an
 * empty, un-hydrated cart, so SSR HTML never flashes a wrong count:
 * consumers should wait for `hydrated` before rendering cart contents.
 */

export interface CartItem {
  slug: string;
  qty: number;
}

interface CartSnapshot {
  items: CartItem[];
  hydrated: boolean;
}

export interface CartContextValue {
  items: CartItem[];
  hydrated: boolean;
  /** Total number of pieces across all lines. */
  count: number;
  add: (slug: string, qty: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  isInCart: (slug: string) => boolean;
}

const STORAGE_KEY = "hp-cart-v1";
const MIN_QTY = 1;
const MAX_QTY = 999;

const clampQty = (qty: number): number => {
  const n = Math.floor(Number(qty));
  if (!Number.isFinite(n)) return MIN_QTY;
  return Math.min(MAX_QTY, Math.max(MIN_QTY, n));
};

const EMPTY_SNAPSHOT: CartSnapshot = { items: [], hydrated: false };

let snapshot: CartSnapshot = EMPTY_SNAPSHOT;
let initialized = false;
const listeners = new Set<() => void>();

function parseStored(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const items: CartItem[] = [];
    for (const entry of parsed) {
      if (
        entry !== null &&
        typeof entry === "object" &&
        typeof (entry as CartItem).slug === "string" &&
        typeof (entry as CartItem).qty === "number"
      ) {
        items.push({ slug: (entry as CartItem).slug, qty: clampQty((entry as CartItem).qty) });
      }
    }
    return items;
  } catch {
    return [];
  }
}

function ensureInitialized() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  let items: CartItem[] = [];
  try {
    items = parseStored(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    items = [];
  }
  snapshot = { items, hydrated: true };
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot.items));
  } catch {
    // Storage unavailable (private mode, quota) — the in-memory cart still works.
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function commit(items: CartItem[]) {
  snapshot = { items, hydrated: true };
  persist();
  emit();
}

function subscribe(listener: () => void): () => void {
  ensureInitialized();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): CartSnapshot {
  return snapshot;
}

function getServerSnapshot(): CartSnapshot {
  return EMPTY_SNAPSHOT;
}

function addItem(slug: string, qty: number) {
  ensureInitialized();
  const existing = snapshot.items.find((i) => i.slug === slug);
  if (existing) {
    commit(
      snapshot.items.map((i) =>
        i.slug === slug ? { ...i, qty: clampQty(i.qty + qty) } : i,
      ),
    );
  } else {
    commit([...snapshot.items, { slug, qty: clampQty(qty) }]);
  }
}

function setItemQty(slug: string, qty: number) {
  ensureInitialized();
  commit(
    snapshot.items.map((i) => (i.slug === slug ? { ...i, qty: clampQty(qty) } : i)),
  );
}

function removeItem(slug: string) {
  ensureInitialized();
  commit(snapshot.items.filter((i) => i.slug !== slug));
}

function clearItems() {
  ensureInitialized();
  commit([]);
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const value = useMemo<CartContextValue>(
    () => ({
      items: snap.items,
      hydrated: snap.hydrated,
      count: snap.items.reduce((sum, i) => sum + i.qty, 0),
      add: addItem,
      setQty: setItemQty,
      remove: removeItem,
      clear: clearItems,
      isInCart: (slug: string) => snap.items.some((i) => i.slug === slug),
    }),
    [snap],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
