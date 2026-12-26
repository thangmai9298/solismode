import Link from "next/link";
import type { ArticleSummary } from "@/lib/content";
import { SILOS, formatDisplayDate, getFitLabel, withBasePath } from "@/lib/site";

export function ArticleCard({ article }: { article: ArticleSummary }) {
  const silo = SILOS[article.silo];

  return (
    <article className="group flex flex-col">
      <Link href={article.urlPath} className="block overflow-hidden">
        <img
          src={withBasePath(article.frontmatter.featuredImage)}
          alt={article.frontmatter.featuredImageAlt || article.frontmatter.title}
          width={800}
          height={1200}
          className="aspect-[2/3] w-full object-cover"
          loading="lazy"
        />
      </Link>

      <div className="mt-3 font-sans text-[16px] leading-[1.3] tracking-[0.04em] text-ink-black">
        <h3 className="font-semibold">
          <Link href={article.urlPath} className="hover:underline hover:underline-offset-4">
            {article.frontmatter.title}
          </Link>
        </h3>
        <p className="mt-0.5 font-normal">
          {silo.label} · {getFitLabel(article.frontmatter.fitRating)} ·{" "}
          {formatDisplayDate(article.frontmatter.updatedAt)}
        </p>
      </div>
    </article>
  );
}
