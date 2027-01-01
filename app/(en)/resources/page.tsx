import { sitePageMetadata } from "../../_components/seo";
import { RESOURCES_HUB } from "../../_components/site-pages";
import { ResourcesHub } from "../../_pages/resources-hub";

export const metadata = sitePageMetadata(RESOURCES_HUB);

export default function Page() {
  return <ResourcesHub />;
}
