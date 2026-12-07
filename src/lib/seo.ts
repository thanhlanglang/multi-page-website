import { SITE_NAME } from "./pages";

// Per-route head: every content route calls this so title and share text stay in step.
export function pageHead(title: string, description: string) {
  const full = `${title} · ${SITE_NAME}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
