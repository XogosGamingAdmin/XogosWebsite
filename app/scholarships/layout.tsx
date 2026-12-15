import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/scholarships",
  title: "Scholarships Earned Through Learning",
  description:
    "Students earn iPlay coins by learning with Xogos and convert them into scholarship funds for universities, trade schools, and certificate programs.",
});

export default function ScholarshipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
