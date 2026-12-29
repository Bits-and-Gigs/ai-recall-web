import type { MetadataRoute } from "next";
import { PRIVACY_DATE, SITE_URL, TERMS_DATE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/pricing", "/compatibility", "/download", "/setup", "/faq", "/usage", "/encryption", "/support", "/refund", "/changelog", "/docs/docker-setup"];
  if (TERMS_DATE) paths.push("/terms");
  if (PRIVACY_DATE) paths.push("/privacy");
  return paths.map((p) => ({ url: SITE_URL + p }));
}
