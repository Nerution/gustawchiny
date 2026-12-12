export const locales = ["pl", "en", "zh"] as const;
export type Locale = (typeof locales)[number];
export type L10n<T = string> = Record<Locale, T>;

export const localeMeta: Record<Locale, { label: string; htmlLang: string; currency: string }> = {
  pl: { label: "PL", htmlLang: "pl", currency: "zł" },
  en: { label: "EN", htmlLang: "en", currency: "PLN" },
  zh: { label: "中文", htmlLang: "zh-CN", currency: "兹罗提" },
};

export const isLocale = (v: unknown): v is Locale => locales.includes(v as Locale);

/** Format a PLN amount the way each audience reads it. */
export function money(lang: Locale, n: number): string {
  const v = n.toFixed(2);
  if (lang === "pl") return `${v.replace(".", ",")} zł`;
  if (lang === "zh") return `${v} 兹罗提`;
  return `${v} PLN`;
}

/** Build a site URL that respects Astro's `base` (GitHub Pages sub-path). */
export function href(lang: Locale, path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.replace(/^\/|\/$/g, "");
  return `${base}/${lang}/${clean ? clean + "/" : ""}`;
}

/** Swap the language segment of the current path, keeping the rest. */
export function switchLocalePath(pathname: string, to: Locale): string {
  return pathname.replace(/\/(pl|en|zh)(\/|$)/, `/${to}$2`);
}

export { ui, useT } from "./ui";
