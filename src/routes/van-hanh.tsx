import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section09 } from "@/content/section09";
import { section10 } from "@/content/section10";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/van-hanh")({
  head: () =>
    pageHead(
      "Website nhiệm vụ và nguyên tắc vận hành",
      "Website quản lý nhân vật, nhiệm vụ và tiến độ vụ án, cùng các nguyên tắc kiểm soát quyền hạn trong roleplay.",
    ),
  component: Page,
});

function Page() {
  return <DocPage to="/van-hanh" sections={[section09, section10]} />;
}
