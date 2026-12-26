import { SITE_NAME } from "@/lib/site";
import { buildMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description:
    "FTC affiliate disclosure explaining how SolisMode marks shoppable wardrobe links with rel=sponsored and keeps every sizing and fabric verdict independent.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <JsonLd
        data={buildWebPageJsonLd({
          path: "/affiliate-disclosure",
          title: "Affiliate Disclosure",
          description:
            "FTC affiliate disclosure explaining how SolisMode marks external fashion reference links with rel=sponsored and keeps every sizing and fabric verdict independent.",
        })}
      />
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-rust">
        FTC Transparency
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold text-ink">
        Affiliate Disclosure
      </h1>
      <div className="solis-prose prose prose-stone mt-8">
        <p>
          In accordance with FTC endorsement guidelines, {SITE_NAME} discloses
          that outbound links to apparel brands and retailers inside our capsule
          wardrobes, lookbooks, and brand fit reviews may be affiliate links.
        </p>
        <p>
          If you purchase through those links, we may earn a small commission at
          no extra cost to you. Every affiliate link uses{" "}
          <code>rel=&quot;sponsored nofollow noopener&quot;</code>, and brands
          cannot pay to alter fit ratings, fabric compositions, or pilling
          assessments.
        </p>
      </div>
    </div>
  );
}
