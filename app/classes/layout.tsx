import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/classes",
  title: "Hands-On Classes for Students",
  description:
    "Xogos classes teach real-world skills like personal finance, journalism, game design, business, and marine biology while students earn iPlay coins.",
});

export default function ClassesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
