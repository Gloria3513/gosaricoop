import PageHero from "@/components/PageHero";

export const metadata = { title: "위탁프로그램 | 고사리 협동조합" };

const PROGRAMS = [
  {
    title: "박물관 교육",
    description:
      "경기도박물관 등 다양한 박물관과 협력하여 전시 연계 교육 프로그램을 기획하고 운영합니다.",
    examples: ["전시실 속 비밀찾기", "유물 체험 교실", "박물관 탐험대"],
    icon: "🏛️",
  },
  {
    title: "학교 교육",
    description:
      "초중고등학교의 교과 과정과 연계하여 역사 체험 교육 프로그램을 진행합니다.",
    examples: ["교과 연계 역사 체험", "향교 프로그램", "진로 탐색 역사 교실"],
    icon: "🏫",
  },
  {
    title: "도서관 교육",
    description:
      "공공도서관과 협력하여 책과 역사를 연결하는 융합 교육 프로그램을 운영합니다.",
    examples: ["역사 독서 교실", "그림책으로 만나는 역사", "도서관 역사 캠프"],
    icon: "📚",
  },
];

export default function ConsignedProgramPage() {
  return (
    <>
      <PageHero
        title="위탁프로그램"
        description="박물관, 학교, 도서관과 함께하는 맞춤형 교육 프로그램입니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "위탁프로그램" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROGRAMS.map((program, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-[var(--color-border)] hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{program.icon}</div>
                <h3 className="text-xl font-bold text-[var(--color-primary-dark)]">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-light)] leading-relaxed">
                  {program.description}
                </p>
                <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                  <p className="text-xs font-medium text-[var(--color-text)] mb-2">
                    주요 프로그램
                  </p>
                  <ul className="space-y-1">
                    {program.examples.map((ex, j) => (
                      <li
                        key={j}
                        className="text-sm text-[var(--color-text-light)] flex items-center gap-2"
                      >
                        <span className="text-[var(--color-accent)]">&bull;</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
