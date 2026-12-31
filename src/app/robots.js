import catalog from "@/catalog.json";
const { domain, live } = catalog;
export default function robots() {
  return live
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: domain + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
