import { sitePageMetadata } from "../../_components/seo";
import { BLOG } from "../../_components/site-pages";
import { BlogIndex } from "../../_pages/blog";

export const metadata = sitePageMetadata(BLOG);

export default function Page() {
  return <BlogIndex />;
}
