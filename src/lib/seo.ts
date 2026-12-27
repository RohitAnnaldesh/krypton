import { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://krypton.studio";
export const SITE_NAME = "KRYPTON";
export const DEFAULT_DESCRIPTION =
  "KRYPTON Studio — World-class digital technology & web development partner engineering high-performance websites, custom web apps, AI automation, and UI/UX design systems.";
export const DEFAULT_KEYWORDS = [
  "Web Development Studio",
  "Next.js Development",
  "Custom Web Applications",
  "UI/UX Design Systems",
  "AI Solutions & Automation",
  "Technical SEO",
  "KRYPTON Hyderabad",
];

export interface PageMetadataProps {
  title: string;
  description?: string;
  path: string;
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  keywords = DEFAULT_KEYWORDS,
}: PageMetadataProps): Metadata {
  const canonicalUrl = `${SITE_URL}${path}`;
  const isHome = path === "/";
  const pageTitle = isHome ? { absolute: title } : title;
  const ogTitle = isHome ? title : `${title} | ${SITE_NAME}`;

  return {
    title: pageTitle,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: canonicalUrl,
      title: ogTitle,
      description,
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — World-class Tech Partner Engineering Your Digital Success`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      creator: "@kryptonstudio",
      images: [`${SITE_URL}/opengraph-image`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
