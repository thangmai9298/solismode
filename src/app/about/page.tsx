import Link from "next/link";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";
import { buildMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "About SolisMode",
  description:
    "SolisMode is an independent fashion knowledge blog covering seasonal color trends, style archetypes, fashion history, and natural textile heritage.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <JsonLd
        data={buildWebPageJsonLd({
          path: "/about",
          title: `About ${SITE_NAME}`,
          description:
            "SolisMode is an independent fashion knowledge blog covering seasonal color trends, style archetypes, fashion history, and natural textile heritage.",
          type: "AboutPage",
        })}
      />
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-rust">
        Editorial Philosophy
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold text-ink">
        About {SITE_NAME}
      </h1>
      <div className="solis-prose prose prose-stone mt-8">
        <p>
          <strong>{SITE_NAME}</strong> is an independent fashion knowledge and
          style-trend blog. We explore seasonal color trends, dressing
          archetypes, fashion history, silhouette theory, and natural textile
          craft—we do <strong>not</strong> operate a retail storefront on this
          site.
        </p>
        <h2>What We Study</h2>
        <p>
          Each essay distills runway shifts, cultural aesthetics, and textile
          fundamentals: fiber origins, Belgian flax GSM weave weights, cashmere
          and merino micron counts, tonal layering formulas, and enduring
          garment proportions.
        </p>
        <h2>External References &amp; Transparency</h2>
        <p>
          Where relevant, articles link outward to fashion houses, archives, or
          partner websites so readers can explore further. Editorial notes may
          be sent to <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>. Please
          review our <Link href="/affiliate-disclosure">affiliate disclosure</Link>{" "}
          for how reader-supported referral links work.
        </p>
      </div>
    </div>
  );
}
