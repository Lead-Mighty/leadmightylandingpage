import { ProductPage, productMetadata, productStaticParams } from "../../../_pages/product";

// Only the four products: any other slug is the site's 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return productStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return productMetadata("zh-hant", (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ProductPage locale="zh-hant" slug={(await params).slug} />;
}
