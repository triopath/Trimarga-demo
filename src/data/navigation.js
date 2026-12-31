import { nav, services } from "./site";
export const SERVICES_LIST = [
  ["google-business-profile", "Business Profile and Optimization"],
  ["seo", "SEO – Search Engine Optimization"],
  ["ai-search", "GEO – AI Search Optimization"],
  ["website-design", "Website Design and Development"],
  ["ecommerce-websites", "E-commerce Website Development"],
  ["portfolio-websites", "Business Portfolio Websites"],
  ["social-media", "Social Media Management"],
  ["branding", "Branding and Graphic Design"],
  ["meta-ads", "Digital Marketing and Meta Ads"],
  ["google-ads", "Google Ads"],
  ["digital-presence-setup", "Business Digital Presence Setup"],
].map(([slug, title]) => ({
  id: slug,
  slug,
  title,
}));

export const QUICK_LINKS = Object.entries(nav).map(([path, label]) => ({
  path,
  label,
}));
export const dropdowns = {
  "/services": services.map(({ slug, title }) => ["/services/" + slug, title]),
  "/work": [
    ["/work?filter=Websites%20%26%20Apps", "Websites"],
    ["/work?filter=Branding", "Posters & branding"],
    ["/work?filter=Video", "Video"],
  ],
};
