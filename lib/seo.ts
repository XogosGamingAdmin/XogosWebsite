import type { Metadata } from "next";

/** The site's canonical origin. Must match metadataBase in app/layout.tsx. */
export const SITE_URL = "https://xogosgaming.com";

const DEFAULT_SHARE_IMAGE = {
  url: "/images/og-hub.jpg",
  width: 1200,
  height: 630,
  alt: "Xogos Gaming, Inc.: Play, Learn, Earn",
};

interface PageSeo {
  /** Route path, e.g. "/scholarships". Used for the canonical URL. */
  path: string;
  /** Page title; the layout template appends " | Xogos Gaming". */
  title: string;
  /** 140-160 characters, shown in search results. */
  description: string;
  image?: { url: string; width: number; height: number; alt: string };
}

/**
 * Metadata for a public page: title, description, canonical URL, and the
 * Open Graph / Twitter share card. Child metadata replaces the root layout's
 * openGraph object entirely, so every field is set here.
 */
export function pageMetadata({
  path,
  title,
  description,
  image = DEFAULT_SHARE_IMAGE,
}: PageSeo): Metadata {
  const shareTitle = `${title} | Xogos Gaming`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Xogos Gaming",
      url: `${SITE_URL}${path}`,
      title: shareTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: "@XogosEducation",
      creator: "@XogosEducation",
      title: shareTitle,
      description,
      images: [image.url],
    },
  };
}
