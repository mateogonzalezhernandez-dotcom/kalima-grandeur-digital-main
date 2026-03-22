import {
  SITE_DOCUMENT_TITLE,
  SITE_META_DESCRIPTION,
  SITE_NAME,
  SITE_OG_DESCRIPTION,
  SITE_OG_IMAGE,
  SITE_OG_TITLE,
  SITE_TWITTER_DESCRIPTION,
  SITE_TWITTER_TITLE,
  SITE_URL,
} from "@/constants/siteMeta";

function setMeta(attr: "name" | "property", key: string, content: string) {
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.setAttribute("content", content);
}

/** Sincroniza título y metas con index.html (SPA). */
export function applySiteMeta() {
  document.title = SITE_DOCUMENT_TITLE;
  setMeta("name", "description", SITE_META_DESCRIPTION);

  setMeta("property", "og:title", SITE_OG_TITLE);
  setMeta("property", "og:description", SITE_OG_DESCRIPTION);
  setMeta("property", "og:url", SITE_URL);
  setMeta("property", "og:image", SITE_OG_IMAGE);
  setMeta("property", "og:site_name", SITE_NAME);

  setMeta("name", "twitter:title", SITE_TWITTER_TITLE);
  setMeta("name", "twitter:description", SITE_TWITTER_DESCRIPTION);
  setMeta("name", "twitter:image", SITE_OG_IMAGE);
  setMeta("name", "twitter:url", SITE_URL);
}
