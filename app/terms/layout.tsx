import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Use",
  description:
    "The terms that govern use of Xogos Gaming, Inc. websites, games, and learning programs, including accounts, rewards, and acceptable use.",
});

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
