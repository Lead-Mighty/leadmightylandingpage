import { WebsitesPage, websitesMetadata } from "../../_pages/websites";

export const metadata = websitesMetadata("hk");

export default function Page() {
  return <WebsitesPage locale="hk" />;
}
