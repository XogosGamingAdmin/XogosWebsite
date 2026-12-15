import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/student-protection",
  title: "Student Protection and Online Safety",
  description:
    "No ads, no microtransactions, no selling student data: how Xogos protects students and their privacy so kids can play and learn safely online.",
});

export default function StudentProtectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
