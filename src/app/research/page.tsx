import PageHero from "@/components/PageHero";

export const metadata = { title: "문화유산활용연구회 | 고사리 협동조합" };

export default function ResearchPage() {
  return (
    <>
      <PageHero
        title="문화유산활용연구회"
        description="문화유산의 교육적 활용을 연구합니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "문화유산활용연구회" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-[var(--color-border)]">
            <h3 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6">
              문화유산활용연구회 소개
            </h3>
            <div className="space-y-4 text-[var(--color-text)] leading-relaxed">
              <p>
                문화유산활용연구회는 고사리 협동조합 소속의 연구 모임으로,
                우리나라의 소중한 문화유산을 교육에 효과적으로 활용하기 위한
                연구와 개발을 수행합니다.
              </p>
              <p>
                구석기 시대부터 근현대에 이르기까지 다양한 시대의 문화유산을
                교육 자료로 개발하고, 체험형 교육 프로그램의 기획과 운영에
                참여합니다.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: "교육 자료 연구",
                  desc: "문화유산을 활용한 교육 자료 연구 및 개발",
                  icon: "📚",
                },
                {
                  title: "프로그램 기획",
                  desc: "체험형 역사문화 교육 프로그램 기획",
                  icon: "📋",
                },
                {
                  title: "교구 개발",
                  desc: "역사 체험 교구 및 키트 개발",
                  icon: "🧩",
                },
                {
                  title: "학술 교류",
                  desc: "박물관, 학교 등과의 학술 교류 활동",
                  icon: "🏫",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 bg-[var(--color-warm-bg)] rounded-xl"
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h4 className="font-bold text-[var(--color-primary-dark)]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--color-text-light)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
