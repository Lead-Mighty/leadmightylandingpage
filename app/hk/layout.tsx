import { RootDocument, rootMetadata } from "../_pages/root";

export const metadata = rootMetadata("hk");

/** The Traditional Chinese site, worded for Hong Kong: app/_i18n/README.md. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="hk">{children}</RootDocument>;
}
