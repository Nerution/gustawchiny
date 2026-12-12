import { useState } from "react";
import { toast } from "@/stores/cart";
import { useT, type Locale } from "@/i18n";

export default function Newsletter({ lang }: { lang: Locale }) {
  const t = useT(lang);
  const [email, setEmail] = useState("");
  return (
    <form className="flex w-full max-w-md flex-1 gap-2"
      onSubmit={(e) => { e.preventDefault(); toast(t.subbed); setEmail(""); }}>
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.nmail}
        className="min-w-0 flex-1 rounded-full border-2 border-ink px-5 py-3.5 outline-none" />
      <button className="btn-dark">{t.n_btn}</button>
    </form>
  );
}
