import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";

const PROGRAMS = [
  {
    title: "자체프로그램",
    description: "지역답사 등 자체 기획 교육 프로그램",
    href: "/programs/self",
    icon: "🏛️",
  },
  {
    title: "위탁프로그램",
    description: "박물관, 학교, 도서관 위탁 교육",
    href: "/programs/consigned",
    icon: "🎓",
  },
  {
    title: "공적프로그램",
    description: "지역답사, 문화돌봄 공적 사업",
    href: "/programs/public",
    icon: "🌏",
  },
];

const NOTICES = [
  {
    id: 1,
    title: "[자료공유] 토지주택박물관에서 어린이 교육교재를 무료 배포합니다.",
    date: "2021.08.19",
  },
  { id: 2, title: "고사리협동조합 개인정보처리방침", date: "2020.12.14" },
  { id: 3, title: "[2019.10.05] 비운의 왕 단종을 찾아서", date: "2019.10.03" },
  {
    id: 4,
    title: "[20190817] 인물로 배우는 우리의 근현대사",
    date: "2019.08.16",
  },
  {
    id: 5,
    title: "[20190720] 독립운동의 현장을 찾아서",
    date: "2019.07.16",
  },
];

const GALLERY_ITEMS = [
  { id: 1, title: "학교말고 향교!! (운계서원 프로그램)" },
  { id: 2, title: "[경기도박물관] 전시실 속 비밀찾기" },
  { id: 3, title: "8일간의 이란(페르시아)답사" },
  { id: 4, title: "한성백제 답사" },
];

const MATERIALS = [
  { title: "구석기 뿔목걸이 만들기", category: "체험교구" },
  { title: "빗살무늬 복원 KIT", category: "체험교구" },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-light)] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <p className="text-[var(--color-accent)] font-medium mb-4 text-sm tracking-wide uppercase">
              역사문화교육 전문 협동조합
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              역사를 배우고
              <br />
              <span className="text-[var(--color-accent)]">문화를 체험하다</span>
            </h2>
            <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl">
              고사리 협동조합은 문화유산을 활용한 교육 프로그램을 기획하고
              운영합니다. 박물관, 학교, 도서관과 함께 살아있는 역사 교육을
              만들어갑니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center px-6 py-3 bg-white text-[var(--color-primary-dark)] font-semibold rounded-xl hover:bg-[var(--color-accent)] hover:text-white transition-all shadow-lg"
              >
                협동조합 소개
              </Link>
              <Link
                href="/community/contact"
                className="inline-flex items-center px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
              >
                문의하기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="교육 프로그램"
            subtitle="다양한 역사문화 교육 프로그램을 만나보세요"
            center
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {PROGRAMS.map((program) => (
              <Link
                key={program.href}
                href={program.href}
                className="group p-8 bg-[var(--color-warm-bg)] rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1 border border-transparent hover:border-[var(--color-border)]"
              >
                <div className="text-4xl mb-4">{program.icon}</div>
                <h4 className="text-xl font-bold text-[var(--color-primary-dark)] group-hover:text-[var(--color-primary)] transition-colors">
                  {program.title}
                </h4>
                <p className="mt-2 text-[var(--color-text-light)]">
                  {program.description}
                </p>
                <span className="inline-block mt-4 text-sm font-medium text-[var(--color-primary)] group-hover:underline">
                  자세히 보기 &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Notice & Gallery Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Notices */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <SectionTitle title="공지사항" />
                <Link
                  href="/community/notice"
                  className="text-sm text-[var(--color-primary)] hover:underline font-medium"
                >
                  더보기 &rarr;
                </Link>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-[var(--color-border)] divide-y divide-[var(--color-border)]">
                {NOTICES.map((notice) => (
                  <Link
                    key={notice.id}
                    href="/community/notice"
                    className="flex items-center justify-between px-6 py-4 hover:bg-[var(--color-warm-bg)] transition-colors first:rounded-t-2xl last:rounded-b-2xl"
                  >
                    <span className="text-sm text-[var(--color-text)] truncate pr-4">
                      {notice.title}
                    </span>
                    <span className="text-xs text-[var(--color-text-light)] whitespace-nowrap">
                      {notice.date}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <SectionTitle title="포토 갤러리" />
                <Link
                  href="/community/gallery"
                  className="text-sm text-[var(--color-primary)] hover:underline font-medium"
                >
                  더보기 &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {GALLERY_ITEMS.map((item) => (
                  <Link
                    key={item.id}
                    href="/community/gallery"
                    className="group relative bg-[var(--color-accent)]/10 rounded-xl overflow-hidden aspect-[4/3] flex items-center justify-center"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <span className="text-5xl opacity-30">🖼️</span>
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity z-20">
                      {item.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Preview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <SectionTitle
              title="교구자료실"
              subtitle="체험 교육을 위한 다양한 교구를 만나보세요"
            />
            <Link
              href="/materials"
              className="text-sm text-[var(--color-primary)] hover:underline font-medium"
            >
              더보기 &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MATERIALS.map((mat, i) => (
              <div
                key={i}
                className="bg-[var(--color-warm-bg)] rounded-2xl p-6 border border-[var(--color-border)] hover:shadow-md transition-shadow"
              >
                <div className="w-full aspect-square bg-[var(--color-accent)]/20 rounded-xl mb-4 flex items-center justify-center text-4xl">
                  🏺
                </div>
                <span className="text-xs font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-2 py-1 rounded-full">
                  {mat.category}
                </span>
                <h4 className="mt-2 font-semibold text-[var(--color-text)]">
                  {mat.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold">
            역사문화교육이 필요하신가요?
          </h3>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            박물관, 학교, 도서관 등 다양한 기관과 협력하여 맞춤형 교육 프로그램을
            제공합니다.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/community/contact"
              className="px-8 py-3 bg-white text-[var(--color-primary-dark)] font-semibold rounded-xl hover:bg-[var(--color-accent)] hover:text-white transition-all shadow-lg"
            >
              문의하기
            </Link>
            <Link
              href="/programs/self"
              className="px-8 py-3 border-2 border-white/30 font-semibold rounded-xl hover:bg-white/10 transition-all"
            >
              프로그램 보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
