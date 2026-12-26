import { SITE_EMAIL, SITE_NAME } from "@/lib/site";
import { buildMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "SolisMode privacy policy explaining static-first publishing, Pinterest save intent links, and third-party apparel retailer link handling.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <JsonLd
        data={buildWebPageJsonLd({
          path: "/privacy-policy",
          title: "Privacy Policy",
          description:
            "SolisMode privacy policy explaining static-first publishing, Pinterest save intent links, and third-party apparel retailer link handling.",
        })}
      />
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-rust">
        Policies
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold text-ink">
        Privacy Policy
      </h1>
      <div className="solis-prose prose prose-stone mt-8">
        <p>
          {SITE_NAME} publishes as a static-first editorial site. We do not
          require user logins, store payment data, or sell personal information.
          Clicking Pinterest Save buttons or retailer links opens third-party
          services governed by their respective privacy policies.
        </p>
        <p>
          Inquiries may be sent to{" "}
          <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
