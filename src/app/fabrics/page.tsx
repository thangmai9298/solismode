import { SILOS } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS.fabrics.title,
  description: SILOS.fabrics.description,
  path: SILOS.fabrics.path,
});

export default function FabricsIndexPage() {
  return <SiloHubPage silo="fabrics" />;
}
