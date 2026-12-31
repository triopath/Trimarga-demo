import catalog from "@/catalog.json";
export default function StructuredData({ service }) {
  const org = {
    "@type": "Organization",
    name: "Trimarga",
    ...(catalog.live
      ? {
          url: catalog.domain,
          logo: catalog.domain + "/image/trimarga-symbol.webp",
        }
      : {}),
  };
  const schema = {
    "@context": "https://schema.org",
    ...(service
      ? {
          "@type": "Service",
          name: service.title,
          description: service.seoDescription,
          provider: org,
        }
      : org),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
