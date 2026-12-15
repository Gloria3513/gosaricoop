import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import { CONTACT } from "@/data/projects";

export const metadata: Metadata = { title: "문의 | 고사리협동조합" };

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
      <PageTitle
        eyebrow="문의"
        title="함께 만들 교육을 이야기해 주세요"
        lead="기관과 대상, 원하는 시기를 알려 주시면 맞춤 프로그램을 제안해 드립니다."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <div className="rounded-2xl border border-line p-8">
          <h2 className="text-[22px] font-bold text-brown">연락처</h2>
          <dl className="mt-6 space-y-5 text-[18px]">
            <div>
              <dt className="text-[15px] font-bold text-gold">전화</dt>
              <dd className="mt-1">
                <a href={`tel:${CONTACT.phone}`} className="text-[26px] font-bold text-ink">
                  {CONTACT.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[15px] font-bold text-gold">본사</dt>
              <dd className="mt-1 text-ink">{CONTACT.address}</dd>
              <dd className="mt-2">
                <a href={mapUrl} target="_blank" rel="noreferrer" className="text-[16px] font-medium text-brown underline underline-offset-4">
                  지도에서 보기
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[15px] font-bold text-gold">분사무소</dt>
              <dd className="mt-1 text-ink">{CONTACT.branches.join(" · ")}</dd>
            </div>
          </dl>
        </div>
        <div>
          <h2 className="text-[22px] font-bold text-brown">이런 일을 함께합니다</h2>
          <ul className="mt-6 space-y-3">
            {KINDS.map((k) => (
              <li key={k} className="rounded-xl bg-[#faf8f5] px-5 py-4 text-[17px] text-ink">
                {k}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
