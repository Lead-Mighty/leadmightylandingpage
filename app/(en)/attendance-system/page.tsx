import { SolutionPage, solutionMetadata } from "../../_pages/solution";

export const metadata = solutionMetadata("attendance");

export default function Page() {
  return <SolutionPage fn="attendance" />;
}
