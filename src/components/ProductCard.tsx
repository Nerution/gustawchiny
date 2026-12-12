import type { Product } from "@/data/products";
import { href, money, useT, type Locale } from "@/i18n";
import Chili from "./Chili";
import AddToCart from "./islands/AddToCart";

export default function ProductCard({ p, lang }: { p: Product; lang: Locale }) {
  const t = useT(lang);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[18px] border border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(80,30,10,.3)]">
      <a href={href(lang, `produkt/${p.id}`)} className="absolute inset-0 z-0" aria-label={p.name[lang]} />
      <div className="relative grid aspect-[4/3] place-items-center text-7xl" style={{ background: p.bg }}>
        {p.tag && (
          <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide ${p.tag === "hot" ? "bg-red text-white" : "bg-gold text-ink"}`}>
            {p.tag === "hot" ? "🔥 HIT" : "★ TOP"}
          </span>
        )}
        <span className="transition group-hover:scale-110 group-hover:-rotate-6">{p.emoji}</span>
        <span className="absolute bottom-2.5 right-3 font-zh text-xl font-black opacity-55">{p.zh}</span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="text-[19px] font-bold">{p.name[lang]}</h3>
        <div className="text-[13px] text-muted">{p.sub[lang]}</div>
        {p.cat !== "tool" && <Chili heat={p.heat} />}
        <span className="score">✓ {t.score} {p.score}/10</span>
        <div className="mt-auto flex items-center justify-between pt-2.5">
          <span className="font-display text-[22px] font-extrabold">{money(lang, p.price)}</span>
          <AddToCart id={p.id} lang={lang} variant="icon" />
        </div>
      </div>
    </article>
  );
}
