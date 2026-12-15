import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/audits",
  title: "Scholarship Fund Audits and Transparency",
  description:
    "How Xogos Gaming scholarship funds are held, tracked, verified, and distributed each quarter, with audit results published for families.",
});

export default function AuditsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
