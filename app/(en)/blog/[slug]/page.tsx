import { POSTS } from "../../../_blog/posts";
import { BlogPost, postMetadata } from "../../../_pages/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return postMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <BlogPost slug={(await params).slug} />;
}
