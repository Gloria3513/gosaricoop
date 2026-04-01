import PageHero from "@/components/PageHero";

export const metadata = { title: "연혁 | 고사리 협동조합" };

const TIMELINE = [
  { year: "2014", events: ["고사리 협동조합 설립"] },
  {
    year: "2015",
    events: ["박물관 교육 프로그램 운영 시작", "문화유산활용연구회 발족"],
  },
  {
    year: "2016",
    events: ["학교 연계 교육 프로그램 확대", "교구자료 개발 시작"],
  },
  {
    year: "2017",
    events: [
      "경기도박물관 위탁교육 운영",
      "도서관 연계 프로그램 개시",
    ],
  },
  {
    year: "2018",
    events: ["운계서원 교육 프로그램 운영", "지역답사 프로그램 확대"],
  },
  {
    year: "2019",
    events: [
      "근현대사 교육 프로그램 개발",
      "독립운동 현장 답사 프로그램 운영",
      "단종 역사 답사 프로그램 운영",
    ],
  },
  {
    year: "2020",
    events: ["비대면 교육 콘텐츠 개발", "문화돌봄 사업 참여"],
  },
  {
    year: "2021",
    events: ["토지주택박물관 교육교재 협력", "공적프로그램 확대 운영"],
  },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        title="연혁"
        description="고사리 협동조합의 발자취를 소개합니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "고사리 소개", href: "/about" },
          { label: "연혁" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-[var(--color-border)]" />

            <div className="space-y-8">
              {TIMELINE.map((item) => (
                <div key={item.year} className="relative pl-12 sm:pl-20">
                  {/* Dot */}
                  <div className="absolute left-2.5 sm:left-6.5 top-1 w-3 h-3 rounded-full bg-[var(--color-primary)] ring-4 ring-[var(--color-warm-bg)]" />

                  <div className="bg-white rounded-xl p-6 shadow-sm border border-[var(--color-border)]">
                    <span className="text-lg font-bold text-[var(--color-primary)]">
                      {item.year}
                    </span>
                    <ul className="mt-2 space-y-1">
                      {item.events.map((event, i) => (
                        <li
                          key={i}
                          className="text-[var(--color-text)] text-sm flex items-start gap-2"
                        >
                          <span className="text-[var(--color-accent)] mt-1">
                            &bull;
                          </span>
                          {event}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
