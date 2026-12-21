import { SILOS } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS.capsules.title,
  description: SILOS.capsules.description,
  path: SILOS.capsules.path,
});

export default function CapsulesIndexPage() {
  return <SiloHubPage silo="capsules" />;
}
