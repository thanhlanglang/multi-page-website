import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section02 } from "@/content/section02";
import { sitePages } from "@/lib/pages";
import { pageHead } from "@/lib/seo";

const page = sitePages[1];
export const Route = createFileRoute("/nguoi-choi")({
  head: () => pageHead(page.title, page.blurb),
  component: Page,
});

function Page() {
  return <DocPage to="/nguoi-choi" sections={[section02]} />;
}
