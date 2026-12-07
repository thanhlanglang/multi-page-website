import tilePalace from "@/assets/tile-palace.jpg";
import tileCourt from "@/assets/tile-court.jpg";
import tileClue from "@/assets/tile-clue.jpg";
import tileStory from "@/assets/tile-story.jpg";
import tilePower from "@/assets/tile-power.jpg";
import tileRules from "@/assets/tile-rules.jpg";

// The content pages in reading order. Header, footer, home tiles and prev/next all read this list.
export const sitePages = [
  {
    to: "/dinh-huong",
    order: "01",
    label: "Định hướng",
    title: "Định hướng phát triển",
    blurb:
      "Roleplay cung triều kết hợp trinh thám, phá án và đấu trí — tầm nhìn chung, hướng đi dài hạn và mô hình vận hành.",
    image: tilePalace,
    alt: "Tranh lụa cổ vẽ cung điện ẩn hiện trong sương",
  },
  {
    to: "/nguoi-choi",
    order: "02",
    label: "Người chơi",
    title: "Đăng ký nhân vật và phân nhóm người chơi",
    blurb:
      "Hai loại form đăng ký, hai nhóm người chơi: chính tuyến theo vụ án và người chơi thường tự do sinh hoạt.",
    image: tileCourt,
    alt: "Tranh lụa cổ vẽ các phi tần và cung nhân trong điện",
  },
  {
    to: "/manh-moi",
    order: "03",
    label: "Manh mối",
    title: "Manh mối ẩn và hệ thống điều tra",
    blurb:
      "Cách quản trị viên phân bổ dữ kiện, điều phối các cuộc gặp, và cách người chơi chủ động điều tra, tìm tâm phúc.",
    image: tileClue,
    alt: "Tranh lụa cổ vẽ cung nhân cầm đèn lồng trên hành lang đêm",
  },
  {
    to: "/cot-truyen",
    order: "04",
    label: "Cốt truyện",
    title: "Cốt truyện khởi đầu và cấu trúc vụ án",
    blurb:
      "Bi kịch diệt môn A gia, những ân oán hậu cung và thế đấu trí giữa tuyến điều tra với tuyến che giấu sự thật.",
    image: tileStory,
    alt: "Tranh lụa cổ vẽ hoàng hậu một mình trong điện vắng",
  },
  {
    to: "/quyen-luc",
    order: "05",
    label: "Quyền lực",
    title: "Quyền lực, phẩm cấp và thẻ nhiệm vụ",
    blurb:
      "Thăng phẩm, giáng phẩm theo diễn biến vụ án, giới hạn quyền lực của từng thân phận và các thẻ đặc quyền.",
    image: tilePower,
    alt: "Tranh lụa cổ vẽ hoàng đế trên ngai và bá quan chầu",
  },
  {
    to: "/van-hanh",
    order: "06",
    label: "Vận hành",
    title: "Website nhiệm vụ và nguyên tắc vận hành",
    blurb:
      "Trung tâm quản lý nhân vật, nhiệm vụ, tiến độ vụ án và những nguyên tắc kiểm soát quyền hạn trong roleplay.",
    image: tileRules,
    alt: "Tranh lụa cổ vẽ án thư với cuộn sách, bút lông và ấn triện",
  },
] as const;

export type SitePage = (typeof sitePages)[number];
export type SitePath = SitePage["to"];

export const SITE_NAME = "Phủ Hách Hòa";
