import type { Metadata } from "next";
import { getLatestRadarFeed, getRadarArchiveDates } from "@/lib/radar";
import { RadarFeed } from "@/components/radar/RadarFeed";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Daily Radar | ${SITE_NAME}`,
  description:
    "Internal daily editorial radar tracking capsule wardrobe, brand fit, styling proportion, and natural-fiber conversations from Google News, Google Trends, and Reddit.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function RadarPage() {
  const feed = getLatestRadarFeed();
  const archiveDates = getRadarArchiveDates();

  return (
    <main className="w-full bg-canvas-white">
      <section className="w-full bg-pale-sage px-6 py-14 sm:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-center justify-between gap-4 font-sans text-[13px] uppercase tracking-[0.04em] text-ink-black">
            <span>Internal Editorial Radar — noindex</span>
            {feed && <span>Scanned {feed.scannedAt}</span>}
          </div>

          <h1 className="mt-6 font-serif text-[44px] leading-[1.08] text-ink-black sm:text-[56px]">
            Daily Radar
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-[20px] leading-[1.4] text-ink-black">
            Morning notes gathered from free public sources—Google News RSS, Google Trends RSS, and
            Reddit style communities—ready to shape into original capsule edits and 2:3 Pinterest
            lookbooks.
          </p>

          {feed && (
            <div className="mt-10 grid gap-6 border-t border-ink-black pt-6 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <p className="font-sans text-[12px] uppercase tracking-[0.04em] text-ink-black">Total Leads</p>
                <p className="mt-1 font-serif text-[36px] text-ink-black">{feed.summary.total}</p>
              </div>
              <div>
                <p className="font-sans text-[12px] uppercase tracking-[0.04em] text-ink-black">Direct Press</p>
                <p className="mt-1 font-serif text-[36px] text-ink-black">{feed.summary.bySource["direct-rss"] ?? 0}</p>
              </div>
              <div>
                <p className="font-sans text-[12px] uppercase tracking-[0.04em] text-ink-black">With Images</p>
                <p className="mt-1 font-serif text-[36px] text-ink-black">{feed.summary.withImages ?? 0}</p>
              </div>
              <div>
                <p className="font-sans text-[12px] uppercase tracking-[0.04em] text-ink-black">Reddit Viral</p>
                <p className="mt-1 font-serif text-[36px] text-ink-black">{feed.summary.bySource.reddit}</p>
              </div>
              <div>
                <p className="font-sans text-[12px] uppercase tracking-[0.04em] text-ink-black">News + Trends</p>
                <p className="mt-1 font-serif text-[36px] text-ink-black">{feed.summary.bySource["google-news"] + feed.summary.bySource["google-trends"]}</p>
              </div>
            </div>
          )}

          {archiveDates.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-ink-black pt-5 font-sans text-[12px] uppercase tracking-[0.04em] text-ink-black">
              <span>Saved Briefs:</span>
              {archiveDates.slice(0, 7).map((d) => (
                <span key={d} className="underline underline-offset-4">
                  {d}.md
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-12 sm:px-10">
        {feed ? (
          <RadarFeed items={feed.items} />
        ) : (
          <div className="border-y border-ink-black py-14 text-center">
            <p className="font-serif text-[26px] text-ink-black">
              No daily radar scan saved yet.
            </p>
            <p className="mt-3 font-sans text-[14px] text-ink-black">
              Run <code>npm run radar:scan</code> to populate <code>content/daily-briefs/latest.json</code>.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
