import Link from "next/link";
import { getAllArticles } from "@/lib/content";
import { getAllBoards } from "@/lib/pinterest";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SILO_LIST, withBasePath } from "@/lib/site";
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
  const boards = getAllBoards();
  const heroLeft =
    articles.find((a) => a.slug === "minimalist-autumn-winter-quiet-luxury-work-capsule") ||
    articles[0];
  const heroRight =
    articles.find((a) => a.slug === "sandwich-method-minimalist-linen-outfits") ||
    articles[1];

  const firstPair = articles.filter((a) => a.silo === "capsules" || a.silo === "brands");
  const secondPair = articles.filter((a) => a.silo === "styling" || a.silo === "fabrics");

  return (
    <>
      <JsonLd data={buildWebsiteJsonLd()} />

      {/* 1. Split-Screen Full-Bleed Hero — Hard Vertical Center Seam, 0px radius, zero gap */}
      <section className="grid w-full grid-cols-1 gap-0 md:grid-cols-2">
        {heroLeft && (
          <Link
            href={heroLeft.urlPath}
            className="group relative block aspect-[2/3] max-h-[82vh] w-full overflow-hidden md:aspect-auto md:min-h-[78vh]"
          >
            <img
              src={withBasePath(heroLeft.frontmatter.featuredImage)}
              alt={heroLeft.frontmatter.featuredImageAlt || heroLeft.frontmatter.title}
              width={800}
              height={1200}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-8 left-6 right-6 text-canvas-white sm:left-10">
              <span className="mb-3 block font-serif text-[28px] leading-none" aria-hidden="true">
                ◇
              </span>
              <p className="font-sans text-[16px] font-semibold leading-[1.2] tracking-[0.04em]">
                {heroLeft.frontmatter.title}
              </p>
              <p className="mt-1 font-sans text-[16px] font-normal leading-[1.2] tracking-[0.04em]">
                {heroLeft.frontmatter.fabricType}
              </p>
            </div>
          </Link>
        )}

        {heroRight && (
          <Link
            href={heroRight.urlPath}
            className="group relative block aspect-[2/3] max-h-[82vh] w-full overflow-hidden md:aspect-auto md:min-h-[78vh]"
          >
            <img
              src={withBasePath(heroRight.frontmatter.featuredImage)}
              alt={heroRight.frontmatter.featuredImageAlt || heroRight.frontmatter.title}
              width={800}
              height={1200}
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-8 left-6 right-6 text-canvas-white sm:left-10">
              <span className="mb-3 block font-serif text-[28px] leading-none" aria-hidden="true">
                ○
              </span>
              <p className="font-sans text-[16px] font-semibold leading-[1.2] tracking-[0.04em]">
                {heroRight.frontmatter.title}
              </p>
              <p className="mt-1 font-sans text-[16px] font-normal leading-[1.2] tracking-[0.04em]">
                Tonal Layering · 2:3 Lookbook
              </p>
            </div>
          </Link>
        )}
      </section>

      {/* 2. Editorial Body Block on Canvas White — Narrow 560px column */}
      <section className="w-full bg-canvas-white px-6 py-16 sm:px-10">
        <p className="label-tracked text-ink-black">Editorial Focus</p>
        <div className="mt-6 max-w-[560px]">
          <h1 className="mb-4 font-serif text-[32px] font-normal leading-[1.18] tracking-[0.01em] text-ink-black sm:text-[40px]">
            Timeless Style, Color Trends &amp; Natural Textiles
          </h1>
          <p className="font-serif text-[20px] leading-[1.35] tracking-[0.02em] text-ink-black">
            SolisMode is an independent fashion knowledge blog exploring seasonal
            color trends, timeless style movements, silhouette theory, and
            natural textile heritage. We do not sell clothing here—instead, we
            document dressing ideas and link outward to trusted cultural and
            design references.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-block font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-ink-black hover:underline hover:underline-offset-4"
          >
            Read More
          </Link>
        </div>
      </section>

      {/* 3. Category Filter Index — Pale Sage (#d8ddc6) full-bleed, printed table of contents */}
      <section className="w-full bg-pale-sage px-6 py-12 sm:px-10">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4 font-sans text-[16px] leading-[1.2] tracking-[0.04em] text-ink-black">
          {SILO_LIST.map((silo) => {
            const count = articles.filter((a) => a.silo === silo.slug).length;
            return (
              <Link
                key={silo.slug}
                href={silo.path}
                className="hover:underline hover:underline-offset-4"
              >
                {silo.label} ({count})
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. 2-Column Editorial Portfolio Grid — Warm Linen (#eee5da) band, 48px gap */}
      <section className="w-full bg-warm-linen px-6 py-14 sm:px-10">
        <p className="label-tracked mb-8 text-ink-black">
          Style Movements &amp; Fashion Culture
        </p>
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {firstPair.map((article) => (
            <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
          ))}
        </div>
      </section>

      {/* 5. 2-Column Editorial Portfolio Grid — Driftwood (#d8d0c5) band */}
      <section className="w-full bg-driftwood px-6 py-14 sm:px-10">
        <p className="label-tracked mb-8 text-ink-black">
          Color Trends &amp; Textile Knowledge
        </p>
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {secondPair.map((article) => (
            <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
          ))}
        </div>
      </section>

      {/* 6. Olive Stone (#afb371) Pinterest FOUND Boards Index */}
      <section className="w-full bg-olive-stone px-6 py-14 sm:px-10">
        <p className="label-tracked text-ink-black">
          Pinterest 2:3 Archive ({boards.length} Boards)
        </p>
        <div className="mt-6 grid gap-x-12 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {boards.map((board) => (
            <Link
              key={board.id}
              href={`/${board.silo}`}
              className="border-b border-ink-black pb-2 font-sans text-[16px] tracking-[0.04em] text-ink-black hover:underline hover:underline-offset-4"
            >
              {board.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
