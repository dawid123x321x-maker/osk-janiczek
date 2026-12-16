import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";
import { Contact } from "@/components/sections/contact";
import { Course } from "@/components/sections/course";
import { Faq } from "@/components/sections/faq";
import { Announcements } from "@/components/sections/announcements";
import { Hero } from "@/components/sections/hero";
import { OnlineLearning } from "@/components/sections/online-learning";
import { Steps } from "@/components/sections/steps";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  name: site.name,
  url: siteUrl,
  logo: `${siteUrl}/apple-touch-icon.png`,
  image: `${siteUrl}/brand/og-image.png`,
  foundingDate: String(site.since),
  hasMap: `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
  telephone: `+48 ${site.phone}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressCountry: "PL",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  areaServed: ["Żegocina", "powiat bocheński", "Nowy Sącz"],
  sameAs: [site.facebook],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Announcements />
      <Course />
      <Steps />
      <OnlineLearning />
      <Faq />
      <Contact />
    </>
  );
}
