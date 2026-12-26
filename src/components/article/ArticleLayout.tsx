import Link from "next/link";
import type { ArticleDocument, ArticleSummary } from "@/lib/content";
import {
  AFFILIATE_DISCLOSURE_SHORT,
  SILOS,
  formatDisplayDate,
  getFitLabel,
  withBasePath,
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
import { formatPublicMediaCredit, getMediaCreditForPath } from "@/lib/media";
import { ArticleCard } from "./ArticleCard";

function extractTocHeadings(markdown: string): { text: string; id: string }[] {
  const headings: { text: string; id: string }[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    const m = line.match(/^##\s+(.+?)\s*$/);
    if (!m) continue;
    const text = m[1].replace(/[`*_~]/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    if (text && id) headings.push({ text, id });
  }
  return headings;
}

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
  const mediaCredit = getMediaCreditForPath(frontmatter.featuredImage);
  const toc = extractTocHeadings(article.content);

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

      <article className="w-full">
        {/* Warm Linen Editorial Header Band */}
        <header className="w-full bg-warm-linen px-6 py-12 sm:px-10">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-sans text-[16px] tracking-[0.04em] text-ink-black">
              <li>
                <Link href="/" className="hover:underline">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={siloDef.path} className="hover:underline">{siloDef.label}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{frontmatter.title}</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:items-start">
            <div>
              <p className="label-tracked text-ink-black">
                {siloDef.label}
                {siloDef.label.toLowerCase() !== frontmatter.pillar.toLowerCase()
                  ? ` · ${frontmatter.pillar}`
                  : ""}
              </p>
              <h1 className="mt-4 font-serif text-[36px] font-normal leading-[1.15] text-ink-black sm:text-[48px]">
                {frontmatter.title}
              </h1>
              <p className="mt-4 max-w-[600px] font-serif text-[19px] leading-[1.4] tracking-[0.02em] text-ink-black">
                {frontmatter.description}
              </p>

              <p className="mt-5 font-sans text-[16px] tracking-[0.04em] text-ink-black">
                Updated {formatDisplayDate(frontmatter.updatedAt)} · {readingTimeMinutes} min read
              </p>

              <dl className="mt-6 grid gap-4 border-y border-ink-black py-4 font-sans text-[16px] tracking-[0.04em] sm:grid-cols-3">
                <div>
                  <dt className="font-semibold uppercase">Aesthetic</dt>
                  <dd className="mt-0.5">{frontmatter.brandName}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase">Silhouette</dt>
                  <dd className="mt-0.5">{getFitLabel(frontmatter.fitRating)}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase">Textile</dt>
                  <dd className="mt-0.5">{frontmatter.fabricType}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <PinterestSaveButton
                  pagePath={urlPath}
                  mediaPath={primaryPin ? `/pins/${primaryPin.filename}` : frontmatter.featuredImage}
                  description={
                    primaryPin
                      ? `${primaryPin.title} — ${primaryPin.description}`
                      : `${frontmatter.title} — ${frontmatter.description}`
                  }
                />
                {primaryBoard && (
                  <span className="font-sans text-[16px] tracking-[0.04em] text-ink-black">
                    Board: {primaryBoard.name}
                  </span>
                )}
              </div>

              {frontmatter.affiliateDisclosure && (
                <p className="mt-6 border-l border-ink-black pl-4 font-sans text-[14px] leading-[1.35] tracking-[0.02em] text-ink-black">
                  FTC Disclosure: {AFFILIATE_DISCLOSURE_SHORT}{" "}
                  <Link href="/affiliate-disclosure" className="underline">
                    Policy
                  </Link>
                </p>
              )}
            </div>

            <figure className="w-full max-w-[320px]">
              <img
                src={withBasePath(frontmatter.featuredImage)}
                alt={frontmatter.featuredImageAlt || frontmatter.title}
                width={800}
                height={1200}
                className="aspect-[2/3] w-full object-cover"
                fetchPriority="high"
              />
              <figcaption className="mt-2 font-sans text-[14px] tracking-[0.02em] text-ink-black">
                {mediaCredit ? formatPublicMediaCredit(mediaCredit) : "2:3 Editorial Plate"}
              </figcaption>
            </figure>
          </div>
        </header>

        {/* Body on Canvas White */}
        <div className="w-full bg-canvas-white px-6 py-12 sm:px-10">
          <div className="mx-auto max-w-[68ch]">
            {toc.length >= 2 && (
              <nav
                aria-label="In this essay"
                className="mb-8 border-y border-ink-black bg-warm-linen px-5 py-4"
              >
                <p className="label-tracked text-[13px] text-ink-black">In This Essay</p>
                <ol className="mt-2.5 grid gap-1.5 font-sans text-[14px] tracking-[0.02em] text-ink-black sm:grid-cols-2">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="hover:underline underline-offset-4">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <FitScaleBar
              brandName={frontmatter.brandName}
              fitRating={frontmatter.fitRating}
              fabricType={frontmatter.fabricType}
              note="Silhouette & drape reference summarizing shoulder line, tailoring ease, and natural-fiber movement."
            />

            <div className="solis-prose prose prose-neutral mt-8 max-w-none">
              {renderedMdx}
            </div>

            <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink-black pt-5 font-sans text-[16px] tracking-[0.04em] text-ink-black">
              <span className="font-semibold uppercase">Tags:</span>
              {frontmatter.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Pale Sage Fresh 2:3 Pinterest Pins Band */}
        {articlePins.length > 0 && (
          <section
            aria-labelledby="pinterest-strip-heading"
            className="w-full bg-pale-sage px-6 py-12 sm:px-10"
          >
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="pinterest-strip-heading" className="label-tracked text-ink-black">
                Save This Edit on Pinterest (3 Fresh 2:3 Pins)
              </h2>
              {primaryBoard && (
                <span className="font-sans text-[16px] tracking-[0.04em] text-ink-black">
                  Target Board: {primaryBoard.name}
                </span>
              )}
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {articlePins.map((pin) => (
                <figure key={pin.id}>
                  <img
                    src={withBasePath(`/pins/${pin.filename}`)}
                    alt={pin.altText}
                    width={1000}
                    height={1500}
                    className="aspect-[2/3] w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 font-sans text-[16px] tracking-[0.04em] text-ink-black">
                    <span className="font-semibold">{pin.overlayHeadline}</span>
                    <PinterestSaveButton
                      pagePath={urlPath}
                      mediaPath={`/pins/${pin.filename}`}
                      description={`${pin.title} — ${pin.description}`}
                      compact
                    />
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Driftwood FAQ Band */}
        <section
          aria-labelledby="faq-heading"
          className="w-full bg-driftwood px-6 py-12 sm:px-10"
        >
          <div className="max-w-[780px]">
            <h2 id="faq-heading" className="label-tracked text-ink-black">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 divide-y divide-ink-black">
              {frontmatter.faq.map((item, idx) => (
                <details key={idx} open={idx === 0} className="group py-5 first:pt-0 last:pb-0">
                  <summary className="cursor-pointer list-none font-sans text-[17px] font-semibold tracking-[0.02em] text-ink-black">
                    <span className="flex items-start justify-between gap-4">
                      <span>{item.question}</span>
                      <span className="font-normal group-open:rotate-45" aria-hidden="true">+</span>
                    </span>
                  </summary>
                  <p className="mt-2 font-serif text-[18px] leading-[1.4] tracking-[0.02em] text-ink-black">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related Edits on Canvas White */}
        {related.length > 0 && (
          <section className="w-full bg-canvas-white px-6 py-14 sm:px-10">
            <div className="mb-8 flex items-baseline justify-between border-b border-ink-black pb-3">
              <h2 className="label-tracked text-ink-black">Related Edits</h2>
              <Link
                href={siloDef.path}
                className="font-sans text-[16px] font-semibold uppercase tracking-[0.04em] text-ink-black hover:underline"
              >
                All {siloDef.shortLabel}
              </Link>
            </div>
            <div className="grid gap-x-12 gap-y-12 md:grid-cols-3">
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
