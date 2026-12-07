import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section06 } from "@/content/section06";
import { section08 } from "@/content/section08";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/quyen-luc")({
  head: () =>
    pageHead(
      "Quyền lực, phẩm cấp và thẻ nhiệm vụ",
      "Thăng phẩm, giáng phẩm theo diễn biến vụ án, giới hạn quyền lực từng thân phận và hệ thống thẻ nhiệm vụ, phần thưởng ẩn.",
    ),
  component: Page,
});

function Page() {
  return <DocPage to="/quyen-luc" sections={[section06, section08]} />;
}
