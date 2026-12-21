import { SILOS } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS.styling.title,
  description: SILOS.styling.description,
  path: SILOS.styling.path,
});

export default function StylingIndexPage() {
  return <SiloHubPage silo="styling" />;
}
