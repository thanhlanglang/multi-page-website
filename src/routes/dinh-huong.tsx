import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section01 } from "@/content/section01";
import { sitePages } from "@/lib/pages";
import { pageHead } from "@/lib/seo";

const page = sitePages[0];
export const Route = createFileRoute("/dinh-huong")({
  head: () => pageHead(page.title, page.blurb),
  component: Page,
});

function Page() {
  return <DocPage to="/dinh-huong" sections={[section01]} />;
}
