import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section02 } from "@/content/section02";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/nguoi-choi")({
  head: () =>
    pageHead(
      "Đăng ký nhân vật và phân nhóm người chơi",
      "Hai nhóm người chơi của Phủ Hách Hòa: chính tuyến trực tiếp theo vụ án và người chơi thường tự do sinh hoạt, cùng nhiệm vụ ẩn.",
    ),
  component: Page,
});

function Page() {
  return <DocPage to="/nguoi-choi" sections={[section02]} />;
}
