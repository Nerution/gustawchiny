import { computed, atom } from "nanostores";
import { persistentMap } from "@nanostores/persistent";
import { productById, FREE_SHIPPING } from "@/data/products";

/** Cart lines keyed by product id → quantity. Persisted in localStorage. */
export const $cart = persistentMap<Record<string, string>>("kg_cart:", {});

export const $cartOpen = atom(false);
export const $toast = atom<{ id: number; msg: string } | null>(null);

export const $lines = computed($cart, (c) =>
  Object.entries(c)
    .map(([id, q]) => ({ product: productById(id)!, qty: Number(q) }))
    .filter((l) => l.product && l.qty > 0),
);
export const $count = computed($lines, (ls) => ls.reduce((a, l) => a + l.qty, 0));
export const $subtotal = computed($lines, (ls) => ls.reduce((a, l) => a + l.qty * l.product.price, 0));
export const $freeShippingLeft = computed($subtotal, (s) => Math.max(0, FREE_SHIPPING - s));

export function addToCart(id: string, qty = 1) {
  const cur = Number($cart.get()[id] ?? 0);
  $cart.setKey(id, String(cur + qty));
}
export function setQty(id: string, qty: number) {
  if (qty <= 0) $cart.setKey(id, undefined as unknown as string);
  else $cart.setKey(id, String(qty));
}
export function clearCart() {
  for (const id of Object.keys($cart.get())) $cart.setKey(id, undefined as unknown as string);
}
export function toast(msg: string) {
  $toast.set({ id: Date.now(), msg });
}
