import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";
import { $lines, $subtotal, clearCart } from "@/stores/cart";
import { FREE_SHIPPING, SHIPPING_COST } from "@/data/products";
import { href, money, useT, type Locale } from "@/i18n";

type Delivery = keyof typeof SHIPPING_COST;
type Pay = "blik" | "p24" | "card";

export default function Checkout({ lang }: { lang: Locale }) {
  const t = useT(lang);
  const lines = useStore($lines);
  const subtotal = useStore($subtotal);
  const [mounted, setMounted] = useState(false);
  const [delivery, setDelivery] = useState<Delivery>("locker");
  const [pay, setPay] = useState<Pay>("blik");
  const [done, setDone] = useState<null | { no: string; eta: string }>(null);
  useEffect(() => setMounted(true), []);

  const ship = subtotal >= FREE_SHIPPING ? 0 : SHIPPING_COST[delivery];
  const total = subtotal + ship;

  if (!mounted) return <div className="h-96" />;

  if (done)
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <div className="text-8xl">🧧</div>
        <h1 className="my-3 text-4xl font-extrabold">{t.succH}</h1>
        <p className="mb-2 font-mono text-sm text-muted">#{done.no}</p>
        <p className="mb-2 text-muted">{t.succP}</p>
        <p className="mb-6 font-semibold">{t.eta}: {done.eta}</p>
        <a href={href(lang)} className="btn-gold">{t.succB}</a>
      </div>
    );

  if (!lines.length)
    return (
      <div className="py-20 text-center text-muted">
        <div className="text-6xl">🥢</div>
        <p className="my-4">{t.co_empty}</p>
        <a href={href(lang) + "#shop"} className="btn-red">{t.back}</a>
      </div>
    );

  const submit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const d = new Date(Date.now() + 12 * 864e5);
    setDone({
      no: "KG-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      eta: d.toLocaleDateString(lang === "zh" ? "zh-CN" : lang, { day: "numeric", month: "long" }),
    });
    clearCart();
    scrollTo({ top: 0 });
  };

  const Radio = <V extends string>({ name, value, cur, set, label, sub }: { name: string; value: V; cur: V; set: (v: V) => void; label: string; sub?: string }) => (
    <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-[1.5px] bg-white px-4 py-3 transition ${cur === value ? "border-red ring-2 ring-red/15" : "border-line"}`}>
      <input type="radio" name={name} checked={cur === value} onChange={() => set(value)} className="accent-red" />
      <span className="flex-1 font-semibold">{label}</span>
      {sub && <span className="text-sm text-muted">{sub}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <div className="flex flex-col gap-8">
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-display text-xl font-bold">1. {t.co_contact}</legend>
          <input className="field" required placeholder={t.co_name} autoComplete="name" />
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="field" required type="email" placeholder={t.co_email} autoComplete="email" />
            <input className="field" type="tel" placeholder={t.co_phone} autoComplete="tel" />
          </div>
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-display text-xl font-bold">2. {t.co_delivery}</legend>
          <Radio name="d" value="locker" cur={delivery} set={setDelivery} label={`📦 ${t.co_locker}`} sub={money(lang, SHIPPING_COST.locker)} />
          <Radio name="d" value="courier" cur={delivery} set={setDelivery} label={`🚚 ${t.co_courier}`} sub={money(lang, SHIPPING_COST.courier)} />
          {delivery === "locker"
            ? <input className="field" required placeholder={t.co_lockerId} />
            : <input className="field" required placeholder={t.co_address} autoComplete="street-address" />}
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-display text-xl font-bold">3. {t.co_pay}</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            <Radio name="p" value="blik" cur={pay} set={setPay} label={t.co_blik} />
            <Radio name="p" value="p24" cur={pay} set={setPay} label={t.co_p24} />
            <Radio name="p" value="card" cur={pay} set={setPay} label={t.co_card} />
          </div>
        </fieldset>
      </div>

      <aside className="h-max rounded-[20px] border border-line bg-white p-6 lg:sticky lg:top-24">
        <h2 className="mb-4 text-2xl font-bold">{t.co_summary}</h2>
        <ul className="flex flex-col gap-3">
          {lines.map(({ product: p, qty }) => (
            <li key={p.id} className="flex items-center gap-3 text-sm">
              <span className="relative grid size-11 place-items-center rounded-lg text-2xl" style={{ background: p.bg }}>
                {p.emoji}<span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-ink text-[11px] font-bold text-white">{qty}</span>
              </span>
              <span className="flex-1 font-medium">{p.name[lang]}</span>
              <span className="font-semibold">{money(lang, p.price * qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-1.5 border-t border-line pt-4 text-sm">
          <div className="flex justify-between"><span>{t.sum}</span><span>{money(lang, subtotal)}</span></div>
          <div className="flex justify-between"><span>{t.co_shipping}</span><span className={ship ? "" : "font-bold text-jade"}>{ship ? money(lang, ship) : t.co_freeShip}</span></div>
        </div>
        <div className="mt-3 flex justify-between border-t-2 border-dashed border-line pt-3 font-display text-2xl font-extrabold">
          <span>{t.sum}</span><span>{money(lang, total)}</span>
        </div>
        <button className="btn-gold mt-5 w-full">{t.co_place}</button>
        <p className="mt-3 text-center text-xs text-muted">🔒 {t.co_demo}</p>
      </aside>
    </form>
  );
}
