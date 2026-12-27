import { HomePage, homeMetadata } from "../_pages/home";

export const metadata = homeMetadata("hk");

export default function Page() {
  return <HomePage locale="hk" />;
}
