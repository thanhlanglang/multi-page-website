import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { section03 } from "@/content/section03";
import { section07 } from "@/content/section07";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/manh-moi")({
  head: () =>
    pageHead(
      "Manh mối ẩn và hệ thống điều tra",
      "Cách manh mối được phân bổ cho từng nhân vật, các cuộc gặp được điều phối, và cơ chế đề cử điều tra, tìm kiếm tâm phúc.",
    ),
  component: Page,
});

function Page() {
  return <DocPage to="/manh-moi" sections={[section03, section07]} />;
}
