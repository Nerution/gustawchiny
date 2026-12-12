import { useMemo, useState } from "react";
import { products, type Category } from "@/data/products";
import { useT, type Locale } from "@/i18n";
import ProductCard from "../ProductCard";

const cats: ("all" | Category)[] = ["all", "base", "spice", "tool", "kit"];

export default function ShopGrid({ lang }: { lang: Locale }) {
  const t = useT(lang);
  const [cat, setCat] = useState<(typeof cats)[number]>("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter((p) =>
      (cat === "all" || p.cat === cat) &&
      (!s || [p.name.pl, p.name.en, p.name.zh, p.zh, p.origin].join(" ").toLowerCase().includes(s)));
  }, [cat, q]);

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group">
          {cats.map((c) => (
            <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{t[`cat_${c}`]}</button>
          ))}
        </div>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search}
          className="w-full rounded-full border-[1.5px] border-line bg-white px-4 py-2.5 outline-none focus:border-red sm:w-72" />
      </div>
      {list.length ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
          {list.map((p) => <ProductCard key={p.id} p={p} lang={lang} />)}
        </div>
      ) : <p className="py-10 text-center text-muted">🤷 {t.noresults}</p>}
    </>
  );
}
