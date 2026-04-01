import PageHero from "@/components/PageHero";

export const metadata = { title: "자체프로그램 | 고사리 협동조합" };

const PROGRAMS = [
  {
    title: "지역답사 프로그램",
    description:
      "우리 지역의 역사 유적지를 직접 방문하여 역사를 체험하는 프로그램입니다. 전문 해설사와 함께하는 깊이 있는 답사를 진행합니다.",
    features: ["전문 해설사 동행", "역사 유적지 현장 학습", "체험 활동 포함"],
    icon: "🗺️",
  },
  {
    title: "이란(페르시아) 답사",
    description:
      "전곡선사박물관 관장님과 함께 떠나는 8일간의 이란(페르시아) 답사 프로그램으로, 세계사적 시야를 넓히는 특별한 경험입니다.",
    features: ["전문가 동행 해외 답사", "세계 문화유산 탐방", "역사 비교 학습"],
    icon: "✈️",
  },
  {
    title: "한성백제 답사",
    description:
      "백성들과 함께 살기 좋은 나라를 만들겠다던 온조의 열기가 느껴지는 한성백제 유적지를 답사합니다.",
    features: ["백제 역사 현장 탐방", "유적지 해설", "역사 토론 활동"],
    icon: "🏯",
  },
];

export default function SelfProgramPage() {
  return (
    <>
      <PageHero
        title="자체프로그램"
        description="고사리 협동조합이 직접 기획하고 운영하는 프로그램입니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "자체프로그램" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {PROGRAMS.map((program, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm border border-[var(--color-border)] hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{program.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[var(--color-primary-dark)]">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-[var(--color-text-light)] leading-relaxed">
                    {program.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {program.features.map((f, j) => (
                      <li
                        key={j}
                        className="text-xs font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-3 py-1 rounded-full"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
