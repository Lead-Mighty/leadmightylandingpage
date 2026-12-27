import { SolutionPage, solutionMetadata } from "../../_pages/solution";

export const metadata = solutionMetadata("payroll");

export default function Page() {
  return <SolutionPage fn="payroll" />;
}
