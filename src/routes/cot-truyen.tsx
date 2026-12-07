import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section04 } from "@/content/section04";
import { section05 } from "@/content/section05";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/cot-truyen")({
  head: () =>
    pageHead(
      "Cốt truyện khởi đầu và cấu trúc vụ án",
      "Bi kịch diệt môn A gia, những ân oán hậu cung và thế đấu trí giữa tuyến điều tra với tuyến che giấu sự thật.",
    ),
  component: Page,
});

function Page() {
  return <DocPage to="/cot-truyen" sections={[section04, section05]} />;
}
