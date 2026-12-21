import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ArticleSummary } from "@/lib/content";
import { SILOS, formatDisplayDate, getFitLabel } from "@/lib/site";
import { PinterestSaveButton } from "@/components/mdx/PinterestSaveButton";

export function ArticleCard({ article }: { article: ArticleSummary }) {
  const silo = SILOS[article.silo];

  return (
    <article className="editorial-card group flex flex-col overflow-hidden rounded-md transition hover:border-gold">
      <div className="relative aspect-[2/3] overflow-hidden border-b border-border-linen bg-sand">
        <Link href={article.urlPath} className="block h-full w-full">
          <img
            src={article.frontmatter.featuredImage}
            alt={article.frontmatter.featuredImageAlt || article.frontmatter.title}
            width={800}
            height={1200}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </Link>
        <div className="absolute right-3 top-3">
          <PinterestSaveButton
            pagePath={article.urlPath}
            mediaPath={article.frontmatter.featuredImage}
            description={`${article.frontmatter.title} — ${article.frontmatter.description}`}
            compact
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em]">
            <Link href={silo.path} className="text-rust hover:underline">
              {silo.shortLabel}
            </Link>
            <span className="font-mono text-ink-muted">
              {getFitLabel(article.frontmatter.fitRating)}
            </span>
          </div>

          <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-ink">
            <Link
              href={article.urlPath}
              className="transition group-hover:text-rust"
            >
              {article.frontmatter.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
            {article.frontmatter.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-border-linen pt-3 text-xs">
          <span className="font-mono text-[10px] text-ink-muted">
            {formatDisplayDate(article.frontmatter.updatedAt)}
          </span>
          <Link
            href={article.urlPath}
            className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-ink transition hover:text-rust"
          >
            Read Edit
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
