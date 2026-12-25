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
      className="not-prose my-10 bg-warm-linen p-6"
      aria-label={title}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink-black pb-3">
        <h3 className="font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-ink-black">
          {title}
        </h3>
        <span className="font-sans text-[14px] tracking-[0.04em] text-ink-black">
          FTC Affiliate Links
        </span>
      </div>

      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <a
            key={`${item.brand}-${item.name}`}
            href={item.href}
            target="_blank"
            rel={AFFILIATE_REL}
            className="group flex flex-col justify-between gap-3 border-b border-ink-black pb-4 text-ink-black"
          >
            <div>
              <p className="font-sans text-[14px] font-semibold uppercase tracking-[0.04em]">
                {item.brand}
              </p>
              <p className="mt-1 font-serif text-[20px] leading-[1.2] group-hover:underline group-hover:underline-offset-4">
                {item.name}
              </p>
              <p className="mt-1 font-sans text-[14px] tracking-[0.02em]">
                {item.fabric}
              </p>
            </div>
            <div className="flex items-center justify-between font-sans text-[15px] tracking-[0.04em]">
              <span>{item.price}</span>
              <span className="font-semibold uppercase group-hover:underline">
                View
              </span>
            </div>
          </a>
        ))}
      </div>
    </aside>
  );
}
