// 카톡·SNS 미리보기 공용 값 — 쪽마다 openGraph 를 쓰면 통째로 바뀌므로 여기서 펼쳐 쓴다
export const SITE_OG = {
  siteName: "고사리협동조합",
  images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "고사리협동조합 — 우리의 역사를 올바르고 재미있게" }],
  locale: "ko_KR",
  type: "website" as const,
};

export function pageOg(title: string, description?: string) {
  return { ...SITE_OG, title, ...(description ? { description } : {}) };
}
