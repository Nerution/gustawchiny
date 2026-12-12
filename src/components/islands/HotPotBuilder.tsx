import { useMemo, useState } from "react";
import { productById } from "@/data/products";
import { addToCart, toast, $cartOpen } from "@/stores/cart";
import { money, useT, type Locale } from "@/i18n";

type Broth = "mala" | "tomato" | "mush" | "yy";
type Pot = "have" | "yy" | "el";
const KIT_DISCOUNT = 0.12;

export function kitFor(ppl: number, broth: Broth, heat: number, pot: Pot): [string, number][] {
  const mult = ppl > 4 ? 2 : 1;
  const bases: Record<Broth, string[]> = {
    mala: ["baza-mala"], tomato: ["baza-pomidorowa"], mush: ["baza-pomidorowa"], yy: ["baza-mala", "baza-pomidorowa"],
  };
  const items: [string, number][] = bases[broth].map((id) => [id, mult]);
  if (heat >= 3) items.push(["pieprz-syczuanski", 1]);
  if (heat >= 4) items.push(["chili-erjingtiao", 1]);
  if (heat >= 2) items.push(["olej-chili", 1]);
  items.push(["sos-sezamowy", Math.ceil(ppl / 3)]);
  if (pot !== "have") items.push(["garnek-yuanyang", 1]);
  items.push(["sitka", Math.ceil(ppl / 4)]);
  items.push(["paleczki", Math.ceil(ppl / 5)]);
  return items;
}

function Opt<T extends string | number>({ value, current, onPick, children }: { value: T; current: T; onPick: (v: T) => void; children: React.ReactNode }) {
  const on = value === current;
  return (
    <button aria-pressed={on} onClick={() => onPick(value)}
      className={`rounded-xl border-[1.5px] px-3.5 py-2 text-sm font-semibold transition ${on ? "border-gold bg-gold text-ink" : "border-white/25 hover:border-white/60"}`}>
      {children}
    </button>
  );
}

export default function HotPotBuilder({ lang }: { lang: Locale }) {
  const t = useT(lang);
  const [ppl, setPpl] = useState(2);
  const [broth, setBroth] = useState<Broth>("yy");
  const [heat, setHeat] = useState(3);
  const [pot, setPot] = useState<Pot>("yy");

  const items = useMemo(() => kitFor(ppl, broth, heat, pot), [ppl, broth, heat, pot]);
  const sum = items.reduce((a, [id, q]) => a + productById(id)!.price * q, 0);
  const disc = sum * KIT_DISCOUNT;

  const addKit = () => {
    items.forEach(([id, q]) => addToCart(id, q));
    toast(`🎁 ${t.kitadded}`);
    $cartOpen.set(true);
  };

  return (
    <div className="relative grid gap-10 overflow-hidden rounded-[28px] bg-ink p-7 text-[#fbecd0] md:grid-cols-2 md:p-11">
      <span aria-hidden className="pointer-events-none absolute -bottom-16 -right-5 font-zh text-[220px] font-black text-white/[.04]">火锅</span>
      <div>
        <div className="eyebrow !text-gold">{t.b_eye}</div>
        <h2 className="text-4xl font-extrabold text-white">{t.b_h}</h2>
        <p className="mt-2.5 opacity-80">{t.b_p}</p>

        <Step label={t.b_people}>{[1, 2, 4, 6, 8].map((n) => <Opt key={n} value={n} current={ppl} onPick={setPpl}>{n} 👤</Opt>)}</Step>
        <Step label={t.b_broth}>{(["mala", "tomato", "mush", "yy"] as Broth[]).map((b) => <Opt key={b} value={b} current={broth} onPick={setBroth}>{t[`broth_${b}`]}</Opt>)}</Step>
        <div className="mt-6">
          <label htmlFor="heat" className="mb-2.5 block text-sm font-bold uppercase tracking-[.06em] text-gold">{t.b_heat}</label>
          <input id="heat" type="range" min={0} max={5} value={heat} onChange={(e) => setHeat(+e.target.value)} className="w-full accent-red" />
          <div className="mt-1 flex justify-between text-[13px] opacity-75">
            <span>{t.h0}</span><span className="font-bold opacity-100">{t.heatL[heat]} {"🌶️".repeat(heat)}</span><span>{t.h5}</span>
          </div>
        </div>
        <Step label={t.b_pot}>{(["have", "yy", "el"] as Pot[]).map((v) => <Opt key={v} value={v} current={pot} onPick={setPot}>{t[`pot_${v}`]}</Opt>)}</Step>
      </div>

      <div className="relative z-10 self-start rounded-[20px] bg-paper p-6 text-ink">
        <div className="eyebrow">{t.r_eye}</div>
        <h3 className="text-2xl font-bold">{t.r_title(ppl)}</h3>
        <div className="text-sm text-muted">{t[`broth_${broth}`]} · {t.heatL[heat]}</div>
        <ul className="my-4 flex flex-col gap-2.5">
          {items.map(([id, q]) => {
            const p = productById(id)!;
            return (
              <li key={id} className="flex items-center gap-2.5 text-[15px]">
                <span className="grid size-9 place-items-center rounded-[10px] text-2xl" style={{ background: p.bg }}>{p.emoji}</span>
                <span>{q > 1 && `${q}× `}{p.name[lang]}</span>
                <span className="ml-auto font-bold">{money(lang, p.price * q)}</span>
              </li>
            );
          })}
        </ul>
        <div className="flex justify-between border-t-2 border-dashed border-line pt-3.5 font-display text-[22px] font-extrabold">
          <span>{t.sum}</span>
          <span><s className="mr-1.5 text-[15px] opacity-40">{money(lang, sum)}</s>{money(lang, sum - disc)}</span>
        </div>
        <div className="text-[13px] font-bold text-jade">✓ {t.r_save(money(lang, disc))}</div>
        <button onClick={addKit} className="btn-dark mt-4 w-full">{t.r_add}</button>
      </div>
    </div>
  );
}

function Step({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <div className="mb-2.5 text-sm font-bold uppercase tracking-[.06em] text-gold">{label}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
