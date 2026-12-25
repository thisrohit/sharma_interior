import { useEffect } from "react";

const SITE = "https://sharma-interior-mu.vercel.app";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

export function SEO({ title, description, path = "/", image = "/og-image.jpg" }: SEOProps) {
  useEffect(() => {
    const url = `${SITE}${path === "/" ? "/" : path}`;
    const img = image.startsWith("http") ? image : `${SITE}${image}`;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", img);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", img);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, path, image]);
  return null;
}
