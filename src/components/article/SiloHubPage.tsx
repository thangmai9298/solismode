import Link from "next/link";
import { getArticlesBySilo } from "@/lib/content";
import { SILOS, type SiloSlug } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/article/ArticleCard";

export function SiloHubPage({ silo }: { silo: SiloSlug }) {
  const def = SILOS[silo];
  const articles = getArticlesBySilo(silo);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: def.label, path: def.path },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="w-full bg-pale-sage px-6 py-12 sm:px-10">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 font-sans text-[16px] tracking-[0.04em] text-ink-black">
            <li>
              <Link href="/" className="hover:underline">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{def.label}</li>
          </ol>
        </nav>

        <h1 className="font-sans text-[24px] font-semibold uppercase tracking-[0.04em] text-ink-black">
          {def.title} ({articles.length})
        </h1>
        <p className="mt-4 max-w-[580px] font-serif text-[18px] leading-[1.4] tracking-[0.02em] text-ink-black">
          {def.description}
        </p>
      </section>

      <section className="w-full bg-warm-linen px-6 py-14 sm:px-10">
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
