import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

export const dynamic = "force-static";

const routes = [
  { path: "/", priority: 1 },
  { path: "/venere/", priority: 0.9 },
  { path: "/configuratore/", priority: 0.8 },
  { path: "/breadvan/", priority: 0.7 },
  { path: "/atelier/", priority: 0.7 },
  { path: "/chi-siamo/", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(route => ({ url: `${SITE_URL}${route.path}`, changeFrequency: "monthly", priority: route.priority }));
}
