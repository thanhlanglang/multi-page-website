import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section05 } from "@/content/section05";
import { sitePages } from "@/lib/pages";
import { pageHead } from "@/lib/seo";

const page = sitePages[4];
export const Route = createFileRoute("/quyen-luc")({
  head: () => pageHead(page.title, page.blurb),
  component: Page,
});

function Page() {
  return <DocPage to="/quyen-luc" sections={[section05]} />;
}
