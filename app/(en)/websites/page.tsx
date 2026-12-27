import { WebsitesPage, websitesMetadata } from "../../_pages/websites";

export const metadata = websitesMetadata("en");

export default function Page() {
  return <WebsitesPage locale="en" />;
}
