import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section03 } from "@/content/section03";
import { sitePages } from "@/lib/pages";
import { pageHead } from "@/lib/seo";

const page = sitePages[2];
export const Route = createFileRoute("/manh-moi")({
  head: () => pageHead(page.title, page.blurb),
  component: Page,
});

function Page() {
  return <DocPage to="/manh-moi" sections={[section03]} />;
}
