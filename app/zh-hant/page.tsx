import { HomePage, homeMetadata } from "../_pages/home";

export const metadata = homeMetadata("zh-hant");

export default function Page() {
  return <HomePage locale="zh-hant" />;
}
