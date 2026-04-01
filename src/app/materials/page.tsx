import PageHero from "@/components/PageHero";

export const metadata = { title: "교구자료실 | 고사리 협동조합" };

const MATERIALS = [
  {
    title: "구석기 뿔목걸이 만들기",
    category: "구석기",
    description: "구석기 시대의 장신구를 직접 만들어보는 체험 교구입니다.",
  },
  {
    title: "빗살무늬 복원 KIT",
    category: "신석기",
    description: "신석기 시대 빗살무늬토기를 복원해보는 체험 키트입니다.",
  },
  {
    title: "고인돌 만들기",
    category: "청동기",
    description: "청동기 시대 대표 유적인 고인돌을 미니어처로 제작합니다.",
  },
  {
    title: "탁본 체험 키트",
    category: "체험교구",
    description: "문화재 탁본의 원리를 배우고 직접 체험해볼 수 있는 키트입니다.",
  },
  {
    title: "전통 문양 스탬프",
    category: "체험교구",
    description: "우리나라 전통 문양을 스탬프로 찍어보는 체험 교구입니다.",
  },
  {
    title: "역사 보드게임",
    category: "교육게임",
    description: "한국사의 주요 사건을 보드게임으로 재미있게 배웁니다.",
  },
];

export default function MaterialsPage() {
  return (
    <>
      <PageHero
        title="교구자료실"
        description="체험 교육을 위한 다양한 교구와 자료를 소개합니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "교구자료실" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MATERIALS.map((mat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[var(--color-border)] hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-[var(--color-accent)]/20 to-[var(--color-primary)]/10 flex items-center justify-center text-6xl">
                  🏺
                </div>
                <div className="p-6">
                  <span className="text-xs font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-2 py-1 rounded-full">
                    {mat.category}
                  </span>
                  <h4 className="mt-3 text-lg font-bold text-[var(--color-text)]">
                    {mat.title}
                  </h4>
                  <p className="mt-2 text-sm text-[var(--color-text-light)] leading-relaxed">
                    {mat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
