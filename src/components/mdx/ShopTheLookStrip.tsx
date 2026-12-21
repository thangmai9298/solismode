import { ExternalLink, ShoppingBag } from "lucide-react";
import { AFFILIATE_REL } from "@/lib/site";

export interface ShopItem {
  brand: string;
  name: string;
  fabric: string;
  price: string;
  href: string;
}

interface ShopTheLookStripProps {
  title?: string;
  items: ShopItem[];
}

export function ShopTheLookStrip({
  title = "Shop the Edit",
  items,
}: ShopTheLookStripProps) {
  return (
    <aside
      className="editorial-card not-prose my-8 rounded-xl p-5 sm:p-6"
      aria-label={title}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-linen pb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-rust" aria-hidden="true" />
          <h3 className="font-serif text-xl font-semibold text-ink">{title}</h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          FTC-Disclosed Affiliate Links
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <a
            key={`${item.brand}-${item.name}`}
            href={item.href}
            target="_blank"
            rel={AFFILIATE_REL}
            className="group flex flex-col justify-between gap-3 rounded-lg border border-border-linen bg-ivory p-4 transition hover:border-gold"
          >
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-rust">
                {item.brand}
              </p>
              <p className="mt-1 font-serif text-lg font-semibold leading-snug text-ink group-hover:text-rust-dark">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{item.fabric}</p>
            </div>
            <div className="flex items-center justify-between border-t border-border-linen pt-2.5 text-xs">
              <span className="font-mono font-semibold text-ink">
                {item.price}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-rust group-hover:text-rust-dark">
                View piece
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </aside>
  );
}
