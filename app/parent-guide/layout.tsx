import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/parent-guide",
  title: "The Parent's Guide to Xogos",
  description:
    "How Xogos turns the hours your kids spend on games into real learning: what they play, what they learn, how rewards work, and how we keep them safe.",
});

export default function ParentGuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
