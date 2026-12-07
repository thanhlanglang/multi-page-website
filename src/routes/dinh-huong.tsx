import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section01 } from "@/content/section01";
import { section11 } from "@/content/section11";
import { section12 } from "@/content/section12";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/dinh-huong")({
  head: () =>
    pageHead(
      "Định hướng phát triển",
      "Phủ Hách Hòa là roleplay cung triều kết hợp trinh thám, phá án và đấu trí: định hướng chung, hướng đi dài hạn và mô hình vận hành.",
    ),
  component: Page,
});

function Page() {
  return <DocPage to="/dinh-huong" sections={[section01, section11, section12]} />;
}
