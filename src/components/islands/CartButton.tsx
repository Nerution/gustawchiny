import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";
import { $count, $cartOpen } from "@/stores/cart";
import { useT, type Locale } from "@/i18n";

export default function CartButton({ lang }: { lang: Locale }) {
  const count = useStore($count);
  const [mounted, setMounted] = useState(false);
  const [bump, setBump] = useState(0);
  useEffect(() => setMounted(true), []);
  useEffect(() => { if (mounted) setBump((b) => b + 1); }, [count]);
  return (
    <button onClick={() => $cartOpen.set(true)} aria-label={useT(lang).cart}
      className="flex items-center gap-2 rounded-full bg-red px-4 py-2.5 text-sm font-semibold text-white shadow-[0_3px_0_var(--color-red-dk)] active:translate-y-0.5">
      🛒 <span className="hidden sm:inline">{useT(lang).cart}</span>
      <span key={bump} className={`grid h-[22px] min-w-[22px] place-items-center rounded-full bg-gold px-1.5 text-xs font-extrabold text-ink ${bump > 1 ? "animate-pop" : ""}`}>
        {mounted ? count : 0}
      </span>
    </button>
  );
}
