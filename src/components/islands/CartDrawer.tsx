import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";
import { $cartOpen, $lines, $subtotal, $freeShippingLeft, $toast, setQty } from "@/stores/cart";
import { FREE_SHIPPING } from "@/data/products";
import { href, money, useT, type Locale } from "@/i18n";

export default function CartDrawer({ lang }: { lang: Locale }) {
  const t = useT(lang);
  const open = useStore($cartOpen);
  // Cart lives in localStorage: render empty on the server and first paint, then fill in.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const storeLines = useStore($lines);
  const storeSubtotal = useStore($subtotal);
  const storeLeft = useStore($freeShippingLeft);
  const lines = mounted ? storeLines : [];
  const subtotal = mounted ? storeSubtotal : 0;
  const left = mounted ? storeLeft : FREE_SHIPPING;
  const toastMsg = useStore($toast);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!toastMsg) return;
    setShowToast(true);
    const tm = setTimeout(() => setShowToast(false), 2000);
    return () => clearTimeout(tm);
  }, [toastMsg]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && $cartOpen.set(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div onClick={() => $cartOpen.set(false)}
        className={`fixed inset-0 z-50 bg-[rgba(20,10,5,.5)] transition ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside aria-label={t.cart_h} aria-hidden={!open}
        className={`fixed right-0 top-0 z-60 flex h-full w-full max-w-[420px] flex-col bg-paper transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] ${open ? "" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-line px-5 py-5">
          <h3 className="text-2xl font-bold">{t.cart_h}</h3>
          <button onClick={() => $cartOpen.set(false)} className="size-10 rounded-full text-2xl hover:bg-paper2" aria-label="Close">×</button>
        </div>
        <div className="flex-1 overflow-auto px-5 py-3">
          {lines.length === 0 ? (
            <div className="px-5 py-16 text-center text-muted"><div className="text-6xl">🥢</div><p className="mt-3">{t.empty}</p></div>
          ) : lines.map(({ product: p, qty }) => (
            <div key={p.id} className="flex items-center gap-3 border-b border-line py-3">
              <a href={href(lang, `produkt/${p.id}`)} className="grid size-14 shrink-0 place-items-center rounded-xl text-3xl" style={{ background: p.bg }}>{p.emoji}</a>
              <div className="flex-1 text-[15px] font-semibold leading-tight">{p.name[lang]}<small className="block font-medium text-muted">{money(lang, p.price)}</small></div>
              <div className="flex items-center gap-2 rounded-full border border-line bg-white p-0.5">
                <button className="size-7 rounded-full font-bold hover:bg-paper2" onClick={() => setQty(p.id, qty - 1)} aria-label="−">−</button>
                <b className="min-w-4 text-center">{qty}</b>
                <button className="size-7 rounded-full font-bold hover:bg-paper2" onClick={() => setQty(p.id, qty + 1)} aria-label="+">+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-line bg-white px-5 py-5">
          <div className="mb-3 text-[13px]">
            <span dangerouslySetInnerHTML={{ __html: left > 0 ? t.free(money(lang, left)) : t.freeok }} />
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-paper2">
              <i className="block h-full bg-jade transition-all" style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }} />
            </div>
          </div>
          <div className="flex justify-between border-t-2 border-dashed border-line pt-3.5 font-display text-[22px] font-extrabold">
            <span>{t.sum}</span><span>{money(lang, subtotal)}</span>
          </div>
          <a href={href(lang, "kasa")} aria-disabled={!lines.length}
            className={`btn-gold mt-3 w-full ${lines.length ? "" : "pointer-events-none opacity-50"}`}>{t.checkout}</a>
        </div>
      </aside>
      <div role="status"
        className={`fixed bottom-6 left-1/2 z-80 -translate-x-1/2 rounded-full bg-ink px-5 py-3 font-semibold text-white transition duration-300 ${showToast ? "" : "pointer-events-none translate-y-[120px] opacity-0"}`}>
        {toastMsg?.msg}
      </div>
    </>
  );
}
