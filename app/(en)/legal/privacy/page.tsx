import { sitePageMetadata } from "../../../_components/seo";
import { LEGAL_PAGES } from "../../../_components/site-pages";
import { LegalPage } from "../../../_pages/legal";

export const metadata = sitePageMetadata(LEGAL_PAGES.privacy);

export default function Page() {
  return <LegalPage page="privacy" />;
}
