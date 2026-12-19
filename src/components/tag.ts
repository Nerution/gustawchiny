import type { Product } from "@/data/products";
import type { Dict } from "@/i18n/ui";

/** Label and colours for a product's corner badge. */
export function tagBadge(tag: NonNullable<Product["tag"]>, t: Dict) {
  if (tag === "hot") return { label: "🔥 HIT", cls: "bg-red text-white" };
  if (tag === "top") return { label: "★ TOP", cls: "bg-gold text-ink" };
  return { label: t.tag_new, cls: "bg-jade text-white" };
}
