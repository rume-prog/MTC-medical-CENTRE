import { site } from "@/config/site";

/** DiagnosticLab JSON-LD built from config — hours match the displayed table. */
export function JsonLd() {
  const openingHoursSpecification = site.hours
    .filter((h) => h.open && h.close)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.open,
      closes: h.close,
    }));

  const data = {
    "@context": "https://schema.org",
    "@type": "DiagnosticLab",
    name: site.name,
    description: site.seo.defaultDescription,
    telephone: site.phoneTel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      addressCountry: "KE",
    },
    url: site.seo.siteUrl,
    openingHoursSpecification,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

