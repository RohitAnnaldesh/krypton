import React from "react";
import { PROCESS_STEPS, SERVICES_DATA } from "@/data/krypton";
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "@/lib/seo";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/opengraph-image`,
    description: DEFAULT_DESCRIPTION,
    telephone: "+91-90306-53454",
    email: "hello@krypton.studio",
    address: {
      "@type": "PostalAddress",
      streetAddress: "HITEC City",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.385,
      longitude: 78.4867,
    },
    areaServed: {
      "@type": "WorldArea",
      name: "Worldwide",
    },
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "30",
      bestRating: "5",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${SITE_NAME} Digital Engineering Services`,
      itemListElement: SERVICES_DATA.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDesc,
          url: `${SITE_URL}/services/${service.slug}`,
        },
      })),
    },
    sameAs: [
      "https://github.com/RohitAnnaldesh/krypton",
      "https://twitter.com/kryptonstudio",
      "https://linkedin.com/company/krypton-studio",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-90306-53454",
        contactType: "customer service",
        availableLanguage: ["English", "Telugu", "Hindi"],
        areaServed: "Worldwide",
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-90306-53454",
        contactType: "sales",
        availableLanguage: ["English", "Telugu", "Hindi"],
        areaServed: "Worldwide",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/playground?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export interface FaqItemSchema {
  question: string;
  answer: string;
}

export function FaqPageJsonLd({ items }: { items: FaqItemSchema[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    description,
    url: `${SITE_URL}/services/${slug}`,
    areaServed: "Worldwide",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.name,
      item: breadcrumb.item.startsWith("http") ? breadcrumb.item : `${SITE_URL}${breadcrumb.item}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function HowToJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Build and Launch a Digital Product with ${SITE_NAME}`,
    description:
      "KRYPTON's 3-step discovery-to-launch process—from sharing your vision and aligning on architecture to shipping production software.",
    totalTime: "P21D",
    step: PROCESS_STEPS.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${SITE_URL}/#steps`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function CaseStudyJsonLd({
  name,
  description,
  slug,
  category,
}: {
  name: string;
  description: string;
  slug: string;
  category: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${name} — ${category} Case Study`,
    headline: `${name} Case Study (${category})`,
    description,
    url: `${SITE_URL}/projects/${slug}`,
    genre: category,
    about: category,
    inLanguage: "en",
    image: `${SITE_URL}/opengraph-image`,
    creator: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ContactPageJsonLd() {
  const openingHours = {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE_NAME} Studio`,
    description:
      "Reach KRYPTON Studio in Hyderabad via phone (+91-90306-53454), WhatsApp, or email (hello@krypton.studio) for web, mobile, and AI development.",
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "ProfessionalService",
      name: SITE_NAME,
      url: SITE_URL,
      telephone: "+91-90306-53454",
      email: "hello@krypton.studio",
      address: {
        "@type": "PostalAddress",
        streetAddress: "HITEC City",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      openingHoursSpecification: [openingHours],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-90306-53454",
          email: "hello@krypton.studio",
          contactType: "customer service",
          areaServed: "Worldwide",
          availableLanguage: ["English", "Telugu", "Hindi"],
          hoursAvailable: openingHours,
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-90306-53454",
          email: "hello@krypton.studio",
          contactType: "sales",
          areaServed: "Worldwide",
          availableLanguage: ["English", "Telugu", "Hindi"],
          hoursAvailable: openingHours,
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
