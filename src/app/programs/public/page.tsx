import PageHero from "@/components/PageHero";

export const metadata = { title: "공적프로그램 | 고사리 협동조합" };

const PROGRAMS = [
  {
    title: "지역답사",
    description:
      "지역 주민을 대상으로 우리 지역의 역사와 문화유산을 탐방하는 공적 답사 프로그램입니다. 지역 사회의 역사 인식 제고에 기여합니다.",
    target: "지역 주민",
    icon: "🚶‍♂️",
  },
  {
    title: "문화돌봄",
    description:
      "문화 소외 계층을 위한 역사문화 교육 프로그램으로, 누구나 역사와 문화를 향유할 수 있도록 지원합니다.",
    target: "문화 소외 계층",
    icon: "🤗",
  },
];

export default function PublicProgramPage() {
  return (
    <>
      <PageHero
        title="공적프로그램"
        description="지역사회와 함께하는 공적 교육 사업입니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "공적프로그램" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {PROGRAMS.map((program, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-[var(--color-border)]"
            >
              <div className="flex items-start gap-5">
                <div className="text-5xl">{program.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-2xl font-bold text-[var(--color-primary-dark)]">
                      {program.title}
                    </h3>
                    <span className="text-xs font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-3 py-1 rounded-full">
                      대상: {program.target}
                    </span>
                  </div>
                  <p className="mt-3 text-[var(--color-text-light)] leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="bg-[var(--color-warm-bg)] rounded-2xl p-8 text-center border border-[var(--color-border)]">
            <p className="text-[var(--color-text-light)]">
              공적프로그램 참여 및 문의는{" "}
              <a
                href="/community/contact"
                className="text-[var(--color-primary)] font-medium hover:underline"
              >
                문의하기
              </a>{" "}
              페이지를 이용해주세요.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
