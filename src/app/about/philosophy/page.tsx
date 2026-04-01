import PageHero from "@/components/PageHero";

export const metadata = { title: "교육이념 | 고사리 협동조합" };

const VALUES = [
  {
    title: "체험 중심 교육",
    description:
      "단순한 지식 전달이 아닌, 직접 만지고 느끼며 배우는 체험 중심의 역사 교육을 지향합니다.",
    icon: "🤲",
  },
  {
    title: "현장 학습",
    description:
      "교실을 벗어나 유적지, 박물관, 문화재 현장에서 역사의 숨결을 직접 느낍니다.",
    icon: "🚶",
  },
  {
    title: "통합적 사고",
    description:
      "역사를 단편적이 아닌, 시대와 문화의 맥락 속에서 통합적으로 이해하는 교육을 합니다.",
    icon: "🧠",
  },
  {
    title: "공동체 교육",
    description:
      "함께 배우고 나누는 과정을 통해 공동체 의식과 협동의 가치를 키웁니다.",
    icon: "🤝",
  },
];

export default function PhilosophyPage() {
  return (
    <>
      <PageHero
        title="교육이념"
        description="고사리 협동조합의 교육 철학을 소개합니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "고사리 소개", href: "/about" },
          { label: "교육이념" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-[var(--color-primary-dark)]">
              &ldquo;역사는 암기가 아니라 체험입니다&rdquo;
            </h3>
            <p className="mt-3 text-[var(--color-text-light)] max-w-2xl mx-auto">
              고사리 협동조합은 살아있는 역사 교육을 위해 다음의 교육 가치를
              추구합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-[var(--color-border)] hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h4 className="text-xl font-bold text-[var(--color-primary-dark)]">
                  {v.title}
                </h4>
                <p className="mt-2 text-[var(--color-text-light)] leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
