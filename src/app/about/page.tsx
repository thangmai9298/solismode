import Link from "next/link";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About SolisMode",
  description:
    "How SolisMode evaluates Belgian flax linen, Grade-A Mongolian cashmere, brand sizing accuracy, and timeless capsule wardrobe proportions for modern dressers.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-rust">
        Editorial Philosophy
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold text-ink">
        About {SITE_NAME}
      </h1>
      <div className="solis-prose prose prose-stone mt-8">
        <p>
          <strong>{SITE_NAME}</strong> is an independent fashion and textile
          journal helping readers in the US, UK, Canada, and Australia build
          calm, durable wardrobes anchored in natural fibers rather than
          disposable trend cycles.
        </p>
        <h2>How We Review Fit &amp; Fabric</h2>
        <p>
          Every capsule edit and brand dossier documents concrete textile data:
          fabric GSM weave weight, wool and cashmere micron diameters (such as
          14–15.5 micron Grade-A cashmere vs. 15–18.5 micron extra-fine merino),
          honest synthetic blend percentages, and clear sizing guidance (
          <code>Runs Small</code>, <code>True to Size</code>, or{" "}
          <code>Relaxed / Large</code>).
        </p>
        <h2>Contact &amp; Transparency</h2>
        <p>
          Editorial notes and sizing updates may be sent to{" "}
          <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>. Please review our{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link> for how
          reader-supported shop links work.
        </p>
      </div>
    </div>
  );
}
