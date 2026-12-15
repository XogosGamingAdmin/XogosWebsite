import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import HomePage from "./HomePage";

// The homepage is the company hub, so it gets company-level search and share
// metadata. The page body is a client component (HomePage.tsx), which cannot
// export metadata itself. The gaming-specific metadata in app/layout.tsx is
// still the default for other pages, including /xogos-gaming.

const TITLE = "Xogos Gaming, Inc. | Educational Games, Courses & Scholarships";
const DESCRIPTION =
  "Xogos Gaming, Inc. builds educational games, an online school, school classes, podcasts, and AI tools for K-12 learners, and helps fund student scholarships.";
const SHARE_DESCRIPTION =
  "One home for every Xogos program: educational games, Xogos Academy, Xogos Education, Xogos Audio, Xogos AI, My Learning Source, iServ, and Historical Conquest.";
const SHARE_IMAGE = {
  url: "/images/og-hub.jpg",
  width: 1200,
  height: 630,
  alt: "Xogos Gaming, Inc.: Play, Learn, Earn, with screenshots of Xogos programs",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  keywords: [
    "Xogos Gaming",
    "Xogos Gaming Inc",
    "Xogos Academy",
    "Xogos Education",
    "Xogos Audio",
    "Xogos AI",
    "My Learning Source",
    "iServ volunteer app",
    "Historical Conquest",
    "educational games",
    "online school",
    "homeschool resources",
    "K-12 education",
    "student scholarships",
    "educational technology company",
    "edtech",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://xogosgaming.com",
    siteName: "Xogos Gaming",
    title: TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@XogosEducation",
    creator: "@XogosEducation",
    title: TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
};

// Tells search engines who the company is and which sites belong to it.
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Xogos Gaming, Inc.",
  alternateName: "Xogos Education",
  url: SITE_URL,
  logo: `${SITE_URL}/images/XogosLogo.png`,
  description: DESCRIPTION,
  sameAs: [
    "https://www.myxogos.com",
    "https://www.xogosacademy.com",
    "https://www.xogoseducation.com",
    "https://www.xogosaudio.com",
    "https://www.xogosai.com",
    "https://www.mylearningsource.com",
    "https://www.iservapp.org",
    "https://www.historicalconquest.com",
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }}
      />
      <HomePage />
    </>
  );
}
