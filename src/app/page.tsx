import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllArticles } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SILO_LIST } from "@/lib/site";
import { buildMetadata, buildWebsiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/article/ArticleCard";

export const metadata = buildMetadata({
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  const articles = getAllArticles();
  const heroOne =
    articles.find((a) => a.slug === "mediterranean-summer-linen-capsule-wardrobe") ||
    articles[0];
  const heroTwo =
    articles.find((a) => a.slug === "warm-terracotta-camel-ecru-tonal-dressing-guide") ||
    articles[1];

  return (
    <>
      <JsonLd data={buildWebsiteJsonLd()} />

      {/* Editorial Lookbook Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-rust">
              Modern Wardrobe Editorial
            </p>

            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.02] text-ink sm:text-7xl">
              Fewer pieces, better{" "}
              <span className="italic text-rust">natural fibers</span>.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
              Thoughtful capsule wardrobes, unfiltered sizing dossiers, and
              textile comparisons across Belgian flax linen, European hemp,
              Grade-A cashmere, and extra-fine merino wool.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/capsules"
                className="inline-flex items-center gap-2 rounded-full bg-rust px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition hover:bg-rust-dark"
              >
                Explore Capsules
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/brands"
                className="inline-flex items-center gap-2 rounded-full border border-ink bg-surface px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-rust hover:text-rust"
              >
                Brand Fit Reviews
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {heroOne && (
              <Link
                href={heroOne.urlPath}
                className="editorial-card group block overflow-hidden rounded-md p-2 transition hover:border-gold"
              >
                <div className="aspect-[2/3] overflow-hidden">
                  <img
                    src={heroOne.frontmatter.featuredImage}
                    alt={heroOne.frontmatter.featuredImageAlt || heroOne.frontmatter.title}
                    width={800}
                    height={1200}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    fetchPriority="high"
                  />
                </div>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-rust">
                  Edit 01 · Summer Linen
                </p>
              </Link>
            )}
            {heroTwo && (
              <Link
                href={heroTwo.urlPath}
                className="editorial-card group mt-10 block overflow-hidden rounded-md p-2 transition hover:border-gold"
              >
                <div className="aspect-[2/3] overflow-hidden">
                  <img
                    src={heroTwo.frontmatter.featuredImage}
                    alt={heroTwo.frontmatter.featuredImageAlt || heroTwo.frontmatter.title}
                    width={800}
                    height={1200}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-gold">
                  Edit 02 · Tonal Dressing
                </p>
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="hairline-rule" />
      </div>

      {/* 4 Editorial Silos */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SILO_LIST.map((silo, idx) => {
            const count = articles.filter((a) => a.silo === silo.slug).length;
            return (
              <Link
                key={silo.slug}
                href={silo.path}
                className="editorial-card group flex flex-col justify-between rounded-md p-6 transition hover:border-gold"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted">
                    <span className="text-rust">0{idx + 1}</span>
                    <span>{count} edits</span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-semibold text-ink group-hover:text-rust">
                    {silo.label}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {silo.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink group-hover:text-rust">
                  Open Silo
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Full Editorial Grid */}
      <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <div className="flex flex-wrap items-end justify-between border-b border-border-linen pb-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-rust">
              Complete Index
            </p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-ink">
              Latest Wardrobe &amp; Textile Edits
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            {articles.length} curated stories
          </span>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
