import type { Metadata } from "next";

/** Title, description, address and link preview for one page. `title` is shown as "Title · AI Recall";
 *  pass `whole` to use it as it is. */
export function pageMeta(path: string, title: string, description: string, whole = false): Metadata {
  return {
    title: whole ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { siteName: "AI Recall", type: "website", url: path, title, description, images: "/opengraph-image.png" },
  };
}
