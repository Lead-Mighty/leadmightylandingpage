import { WebsitesPage, websitesMetadata } from "../../_pages/websites";

export const metadata = websitesMetadata("zh-hant");

export default function Page() {
  return <WebsitesPage locale="zh-hant" />;
}
