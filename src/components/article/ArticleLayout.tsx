import Link from "next/link";
import { CalendarDays, ChevronRight, Clock, Info } from "lucide-react";
import type { ArticleDocument, ArticleSummary } from "@/lib/content";
import {
  AFFILIATE_DISCLOSURE_SHORT,
  SILOS,
  formatDisplayDate,
  getFitLabel,
} from "@/lib/site";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductReviewJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { FitScaleBar } from "@/components/mdx/FitScaleBar";
import { PinterestSaveButton } from "@/components/mdx/PinterestSaveButton";
import { getBoardById, getPinsForArticle } from "@/lib/pinterest";
import { ArticleCard } from "./ArticleCard";

export function ArticleLayout({
  article,
  renderedMdx,
  related,
}: {
  article: ArticleDocument;
  renderedMdx: React.ReactNode;
  related: ArticleSummary[];
}) {
  const { frontmatter, silo, urlPath, readingTimeMinutes } = article;
  const siloDef = SILOS[silo];
  const articlePins = getPinsForArticle(urlPath);
  const primaryPin = articlePins[0];
  const primaryBoard = primaryPin ? getBoardById(primaryPin.boardId) : undefined;

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: siloDef.label, path: siloDef.path },
    { name: frontmatter.title, path: urlPath },
  ];

  const schemaInput = {
    urlPath,
    title: frontmatter.title,
    description: frontmatter.description,
    publishedAt: frontmatter.publishedAt,
    updatedAt: frontmatter.updatedAt,
    pillar: frontmatter.pillar,
    featuredImage: frontmatter.featuredImage,
    tags: frontmatter.tags,
    faq: frontmatter.faq,
    brandName: frontmatter.brandName,
    productMeta: frontmatter.productMeta,
  };

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildArticleJsonLd(schemaInput)} />
      <JsonLd data={buildFaqJsonLd(frontmatter.faq)} />
      <JsonLd data={buildProductReviewJsonLd(schemaInput)} />

      <article className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
            <li>
              <Link href="/" className="hover:text-rust">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link href={siloDef.path} className="hover:text-rust">
                {siloDef.label}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-medium text-ink" aria-current="page">
              {frontmatter.title}
            </li>
          </ol>
        </nav>

        <header className="grid gap-9 border-b border-border-linen pb-10 lg:grid-cols-[1fr_290px] lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]">
              <Link href={siloDef.path} className="text-rust hover:underline">
                {siloDef.label}
              </Link>
              <span className="text-gold" aria-hidden="true">
                /
              </span>
              <span className="text-ink-muted">{frontmatter.pillar}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] text-ink sm:text-6xl">
              {frontmatter.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {frontmatter.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-rust" aria-hidden="true" />
                Updated{" "}
                <time dateTime={frontmatter.updatedAt} className="font-medium text-ink">
                  {formatDisplayDate(frontmatter.updatedAt)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-rust" aria-hidden="true" />
                {readingTimeMinutes} min read
              </span>
            </div>

            {/* Garment & Textile Dossier */}
            <dl className="editorial-card mt-6 grid gap-3 rounded-lg p-4 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Featured Label
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-ink">
                  {frontmatter.brandName}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Fit Consensus
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-rust">
                  {getFitLabel(frontmatter.fitRating)}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Primary Textile
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-ink">
                  {frontmatter.fabricType}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <PinterestSaveButton
                pagePath={urlPath}
                mediaPath={
                  primaryPin
                    ? `/pins/${primaryPin.filename}`
                    : frontmatter.featuredImage
                }
                description={
                  primaryPin
                    ? `${primaryPin.title} — ${primaryPin.description}`
                    : `${frontmatter.title} — ${frontmatter.description}`
                }
              />
              {primaryBoard && (
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Board: {primaryBoard.name}
                </span>
              )}
            </div>

            {frontmatter.affiliateDisclosure && (
              <div className="mt-5 flex items-start gap-2.5 border-l-2 border-gold bg-sand/80 px-4 py-3 text-xs leading-relaxed text-ink-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-rust" aria-hidden="true" />
                <p>
                  <strong className="text-ink">Disclosure:</strong>{" "}
                  {AFFILIATE_DISCLOSURE_SHORT}{" "}
                  <Link
                    href="/affiliate-disclosure"
                    className="font-semibold text-rust underline underline-offset-2"
                  >
                    Read policy
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>

          <figure className="mx-auto w-full max-w-[290px]">
            <div className="editorial-card overflow-hidden rounded-md p-2">
              <img
                src={frontmatter.featuredImage}
                alt={frontmatter.featuredImageAlt || frontmatter.title}
                width={800}
                height={1200}
                className="aspect-[2/3] w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <figcaption className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              2:3 Pinterest Editorial Plate
            </figcaption>
          </figure>
        </header>

        <FitScaleBar
          brandName={frontmatter.brandName}
          fitRating={frontmatter.fitRating}
          fabricType={frontmatter.fabricType}
          note="Consensus fit guidance aggregated from garment measurements, natural-fiber shrinkage notes, and US/UK/CA/AU size charts."
        />

        <div className="solis-prose prose prose-stone mx-auto mt-8 max-w-none">
          {renderedMdx}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border-linen pt-6">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Indexed under:
          </span>
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border-linen bg-surface px-3 py-0.5 text-xs text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Fresh 1000x1500 Pinterest Pin Strip (FOUND Alignment) */}
        {articlePins.length > 0 && (
          <section
            aria-labelledby="pinterest-strip-heading"
            className="editorial-card mt-12 rounded-lg p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border-linen pb-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-rust">
                  Pin → Board → Page
                </p>
                <h2
                  id="pinterest-strip-heading"
                  className="mt-1 font-serif text-3xl font-semibold text-ink"
                >
                  Save This Edit on Pinterest (3 Fresh 2:3 Pins)
                </h2>
              </div>
              {primaryBoard && (
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Target Board: {primaryBoard.name}
                </span>
              )}
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {articlePins.map((pin) => (
                <figure
                  key={pin.id}
                  className="overflow-hidden rounded-md border border-border-linen bg-ivory"
                >
                  <div className="relative aspect-[2/3] overflow-hidden border-b border-border-linen">
                    <img
                      src={`/pins/${pin.filename}`}
                      alt={pin.altText}
                      width={1000}
                      height={1500}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute right-2.5 top-2.5">
                      <PinterestSaveButton
                        pagePath={urlPath}
                        mediaPath={`/pins/${pin.filename}`}
                        description={`${pin.title} — ${pin.description}`}
                        compact
                      />
                    </div>
                  </div>
                  <figcaption className="space-y-1 p-3.5">
                    <p className="font-serif text-base font-semibold leading-snug text-ink">
                      {pin.overlayHeadline}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-rust">
                      {pin.publishWindow}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section
          aria-labelledby="faq-heading"
          className="editorial-card mt-12 rounded-lg p-6 sm:p-8"
        >
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-rust">
            Editorial Q&amp;A
          </p>
          <h2
            id="faq-heading"
            className="mt-1 font-serif text-3xl font-semibold text-ink"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-border-linen">
            {frontmatter.faq.map((item, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group py-4 first:pt-0 last:pb-0"
              >
                <summary className="cursor-pointer list-none font-serif text-xl font-semibold text-ink transition hover:text-rust">
                  <span className="flex items-start justify-between gap-4">
                    <span>{item.question}</span>
                    <span
                      className="font-mono text-sm text-gold transition group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2 pr-6 text-sm leading-relaxed text-ink-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-14">
            <div className="flex items-end justify-between border-b border-border-linen pb-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-rust">
                  From the Archive
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
                  Related Wardrobe Edits
                </h2>
              </div>
              <Link
                href={siloDef.path}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-rust hover:underline"
              >
                All {siloDef.shortLabel} →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={`${item.silo}-${item.slug}`} article={item} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
