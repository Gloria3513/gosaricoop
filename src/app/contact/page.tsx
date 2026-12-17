import type { Metadata } from "next";
import { pageOg } from "../og";
import { CONTACT } from "@/data/projects";
import { PageHead } from "@/components/parts";

export const metadata: Metadata = {
  title: "문의 | 고사리협동조합",
  description: "고사리협동조합에 교육·사업을 문의하세요.",
  openGraph: pageOg("문의 | 고사리협동조합", "고사리협동조합에 교육·사업을 문의하세요."),
};

const KINDS = [
  "박물관·유적 교육 프로그램 기획과 운영",
  "학교·도서관·지역아동센터 역사 수업",
  "문화유산 답사·투어·캠프",
  "3D 스캔·VR·AR 기록과 콘텐츠",
  "교육 영상·교재·교구 제작",
];

export default function ContactPage() {
  const mapUrl = `https://map.naver.com/p/search/${encodeURIComponent(CONTACT.address)}`;
  return (
    <>
      <PageHead
        kicker="문의"
        title={<>함께 만들 교육을<br />이야기해 주세요</>}
        lead="기관과 대상, 원하는 시기를 알려 주시면 맞춤 프로그램을 제안해 드립니다."
      />
      <section className="mx-auto grid max-w-[1200px] gap-16 px-5 py-20 md:grid-cols-2 md:py-28">
        <dl data-reveal-stagger className="border-t border-ink/80">
          <div data-reveal className="border-b border-line py-7">
            <dt className="text-[14px] font-bold tracking-[0.06em] text-gold">전화</dt>
            <dd className="mt-2">
              <a href={`tel:${CONTACT.phone}`} className="num text-[40px] font-bold text-ink hover:text-brown">
                {CONTACT.phone}
              </a>
            </dd>
          </div>
          <div data-reveal className="border-b border-line py-7">
            <dt className="text-[14px] font-bold tracking-[0.06em] text-gold">본사</dt>
            <dd className="mt-2 text-[20px] text-ink">{CONTACT.address}</dd>
            <dd className="mt-3">
              <a href={mapUrl} target="_blank" rel="noreferrer" className="text-[16px] font-bold text-brown underline underline-offset-[6px]">
                지도에서 보기 ↗
              </a>
            </dd>
          </div>
          <div data-reveal className="border-b border-line py-7">
            <dt className="text-[14px] font-bold tracking-[0.06em] text-gold">분사무소</dt>
            <dd className="mt-2 text-[20px] text-ink">{CONTACT.branches.join(" · ")}</dd>
          </div>
        </dl>
        <div data-reveal-stagger>
          <h2 data-reveal className="font-serif text-[26px] font-bold text-ink md:text-[32px]">이런 일을 함께합니다</h2>
          <ol className="mt-8 border-t border-ink/80">
            {KINDS.map((k, i) => (
              <li key={k} data-reveal className="flex gap-5 border-b border-line py-5 text-[18px] text-ink">
                <span className="num font-bold text-gold">0{i + 1}</span>
                {k}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
