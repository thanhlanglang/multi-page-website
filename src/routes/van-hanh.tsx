import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section06 } from "@/content/section06";
import { sitePages } from "@/lib/pages";
import { pageHead } from "@/lib/seo";

const page = sitePages[5];
export const Route = createFileRoute("/van-hanh")({
  head: () => pageHead(page.title, page.blurb),
  component: Page,
});

function Page() {
  return <DocPage to="/van-hanh" sections={[section06]} />;
}
