import type { MetadataRoute } from "next";
import { PRIVACY_IS_DRAFT, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/pricing", "/download", "/setup", "/faq", "/support", "/changelog", "/docs/docker-setup"];
  if (!PRIVACY_IS_DRAFT) paths.push("/privacy");
  return paths.map((p) => ({ url: SITE_URL + p }));
}
