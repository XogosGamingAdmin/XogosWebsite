import type { Metadata } from "next";

// The former homepage. It keeps the gaming-focused title and description from
// app/layout.tsx, but its share links now point at /xogos-gaming.

const TITLE =
  "Xogos Gaming | Educational Games for K-12 Students, Homeschool & Teachers";
const DESCRIPTION =
  "Educational games for K-12 students, homeschoolers, parents, and teachers. Learn history, personal finance, science, and math through engaging gameplay.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  alternates: { canonical: "/xogos-gaming" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://xogosgaming.com/xogos-gaming",
    siteName: "Xogos Gaming",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/og-homepage.png",
        width: 1024,
        height: 1024,
        alt: "Xogos Gaming - Play, Learn, Earn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@XogosEducation",
    creator: "@XogosEducation",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-homepage.png"],
  },
};

export default function XogosGamingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
