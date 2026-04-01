import PageHero from "@/components/PageHero";

export const metadata = { title: "고사리협동조합 | 고사리 소개" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="고사리협동조합"
        description="역사문화교육 전문 협동조합을 소개합니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "고사리 소개" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-[var(--color-border)]">
            <h3 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6">
              고사리 협동조합이란?
            </h3>
            <div className="prose prose-lg max-w-none text-[var(--color-text)] leading-relaxed space-y-4">
              <p>
                고사리 협동조합은 <strong>역사문화교육 전문 협동조합</strong>
                입니다. 2014년 설립 이래 문화유산을 활용한 다양한 교육
                프로그램을 기획하고 운영해 오고 있습니다.
              </p>
              <p>
                박물관, 학교, 도서관 등 다양한 기관과 협력하여 어린이부터
                성인까지 모든 연령대가 참여할 수 있는 살아있는 역사 교육을
                만들어갑니다.
              </p>
              <p>
                구석기 시대부터 근현대까지, 체험과 답사를 통해 역사를 직접
                느끼고 배울 수 있는 프로그램을 제공합니다.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: "설립연도", value: "2014년" },
                { label: "주요사업", value: "역사문화교육" },
                { label: "소재지", value: "경기도 용인시" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="text-center p-6 bg-[var(--color-warm-bg)] rounded-xl"
                >
                  <p className="text-sm text-[var(--color-text-light)]">
                    {item.label}
                  </p>
                  <p className="text-xl font-bold text-[var(--color-primary-dark)] mt-1">
                    {item.value}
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
