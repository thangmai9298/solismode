import { SILOS } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS.brands.title,
  description: SILOS.brands.description,
  path: SILOS.brands.path,
});

export default function BrandsIndexPage() {
  return <SiloHubPage silo="brands" />;
}
