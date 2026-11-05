"use client";

// Lista de cotización: un carro liviano en localStorage que se comparte entre componentes.
import { useSyncExternalStore } from "react";
import { readJSON, writeJSON } from "@/lib/storage";
import type { CartItem } from "./types";

const KEY = "bwork:quote-list";
const EMPTY: CartItem[] = [];
let items: CartItem[] | null = null;
const listeners = new Set<() => void>();

function current(): CartItem[] {
  if (items === null) items = readJSON<CartItem[]>(KEY, []);
  return items;
}

function set(next: CartItem[]) {
  items = next;
  writeJSON(KEY, next);
  listeners.forEach((fn) => fn());
}

export const quoteList = {
  add(item: Omit<CartItem, "quantity">, quantity = 1) {
    const list = current();
    const i = list.findIndex((x) => x.productId === item.productId && x.inches === item.inches && x.mount === item.mount);
    if (i >= 0) {
      set(list.map((x, j) => (j === i ? { ...x, quantity: x.quantity + quantity } : x)));
    } else {
      set([...list, { ...item, quantity }]);
    }
  },
  remove(productId: string, inches: number, mount?: CartItem["mount"]) {
    set(current().filter((x) => !(x.productId === productId && x.inches === inches && x.mount === mount)));
  },
  clear() {
    set([]);
  },
};

export function useQuoteList(): CartItem[] {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    current,
    () => EMPTY,
  );
}
