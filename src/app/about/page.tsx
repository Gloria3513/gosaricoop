import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import { HISTORY, MEMBERS } from "@/data/projects";

export const metadata: Metadata = { title: "고사리 소개 | 고사리협동조합" };

export default function AboutPage() {
  return (
    <>
      <PageTitle
        eyebrow="고사리 소개"
        title="옛 역사를 익히는 곳, 고사리"
        lead="‘고사리(古史肄)’는 옛 古, 역사 史, 익힐 肄 — ‘옛 역사를 익힌다’는 뜻입니다. 잊혀 가는 전통문화와 소중한 우리 역사를 즐겁게 익히도록 문화·역사 전문가가 모여 만든 협동조합입니다."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:items-start">
        <img src="/photos/members.jpg" alt="고사리협동조합 회원사 대표들" className="photo w-full rounded-2xl" />
        <div>
          <h2 className="text-[28px] font-bold text-brown md:text-[34px]">인사말</h2>
          <div className="mt-6 space-y-5 text-[17px] leading-8 text-muted">
            <p>
              고사리협동조합은 문화유산 활용에 집중하며 다양한 콘텐츠를 개발해 왔습니다. 많은 지역의
              문화유산을 체험하고, 더불어 많은 분을 만났습니다. 기뻐서 웃었고, 지치고 힘들어도 웃었습니다.
            </p>
            <p>
              지식 전달 중심의 교육에서 벗어나 올바르고 재미있는 문화·역사 콘텐츠를 계속 만들어 내는 것.
              그것이 고사리협동조합의 꿈입니다. 지나온 10년을 밑거름 삼아 앞으로의 10년을 새로운 마음으로
              준비합니다.
            </p>
            <p className="font-bold text-ink">고사리협동조합 대표 김미희</p>
          </div>
        </div>
      </section>

      <section className="bg-[#faf8f5]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-[28px] font-bold text-brown md:text-[34px]">함께하는 다섯 회원사</h2>
          <p className="mt-3 text-[17px] text-muted">각자의 전문성을 가진 다섯 곳이 모여 고사리를 이룹니다.</p>
          <img src="/photos/p3-001.jpg" alt="퍼니고사리, 해피트리북스, 애듀장터, 한발두발, 경기문화강사모임" className="mt-8 w-full max-w-3xl rounded-2xl bg-white" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MEMBERS.map((m) => (
              <li key={m.org} className="rounded-2xl border border-line bg-white p-5">
                <p className="text-[18px] font-bold text-brown">{m.org}</p>
                <p className="mt-2 text-[16px] font-medium text-ink">{m.name}</p>
                <p className="mt-1 text-[14px] leading-6 text-muted">{m.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="history" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <h2 className="text-[28px] font-bold text-brown md:text-[34px]">걸어온 길</h2>
        <ol className="mt-10 border-l-2 border-gold/50">
          {HISTORY.map((h) => (
            <li key={h.date} className="relative pb-8 pl-8 last:pb-0">
              <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-gold" />
              <p className="text-[15px] font-bold text-gold">{h.date}</p>
              <p className="mt-1 text-[18px] text-ink">{h.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
