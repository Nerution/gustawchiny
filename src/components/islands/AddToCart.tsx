import { addToCart, toast } from "@/stores/cart";
import { productById } from "@/data/products";
import { useT, type Locale } from "@/i18n";

export default function AddToCart({ id, lang, variant = "full" }: { id: string; lang: Locale; variant?: "icon" | "full" }) {
  const t = useT(lang);
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(id);
    toast(`✓ ${t.added}: ${productById(id)?.name[lang]}`);
  };
  if (variant === "icon")
    return (
      <button onClick={onClick} aria-label={t.addbtn}
        className="relative z-10 grid size-11 place-items-center rounded-full bg-red text-2xl font-bold text-white shadow-[0_3px_0_var(--color-red-dk)] transition hover:bg-red-dk active:translate-y-0.5">
        +
      </button>
    );
  return <button onClick={onClick} className="btn-gold">{t.addbtn}</button>;
}
