import copy from "../copy.json";
import { services, projects, nav } from "../data/site";
const getService = (path) =>
  services.find((s) => "/services/" + s.slug === path);
const getProject = (path) => projects.find((p) => "/work/" + p.slug === path);
export const routes = [
  ...Object.keys(nav),
  ...services.map((s) => "/services/" + s.slug),
  ...projects.map((p) => "/work/" + p.slug),
  "/privacy",
  "/terms",
];
function meta(path) {
  const s = getService(path),
    p = getProject(path);
  const title =
    {
      "/": "Trimarga | Technology, Marketing & Creative Agency",
      "/services": "Digital services",
      "/about": "About us",
      "/contact": "Start a project",
      "/work": "Our work",
      "/privacy": "Privacy policy",
      "/terms": "Terms",
    }[path] ||
    p?.title ||
    "Page not found";
  return {
    title: s?.seoTitle || (path === "/" ? title : title + " | Trimarga"),
    description:
      s?.seoDescription ||
      p?.description ||
      {
        "/": copy.hero.split(". ")[0] + ".",
        "/work": copy.work,
        "/services":
          "Explore Trimarga’s websites, applications, digital marketing, branding and creative production services.",
        "/contact": copy.contact,
        "/about": copy.about[0],
      }[path] ||
      title + " — Trimarga Business Growth Partners",
    s,
    p,
  };
}

import catalog from "@/catalog.json";
const { domain, live } = catalog;
export function pageMeta(path) {
  const { title, description, p } = meta(path);
  return {
    title,
    description,
    ...(live
      ? {
          alternates: { canonical: domain + path },
          openGraph: {
            title,
            description,
            url: domain + path,
            images: [
              domain +
                (p?.cover
                  ? "/work-assets/" + p.cover
                  : "/image/trimarga-symbol.webp"),
            ],
          },
        }
      : {}),
  };
}
