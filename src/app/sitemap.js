import catalog from "@/catalog.json";
const { domain, live } = catalog;
import { routes } from "@/routes/metadata";
export default function sitemap() {
  return live ? routes.map((path) => ({ url: domain + path })) : [];
}
