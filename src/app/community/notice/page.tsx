import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = { title: "공지사항 | 고사리 협동조합" };

const NOTICES = [
  { id: 1, title: "[자료공유] 토지주택박물관에서 어린이 교육교재를 무료 배포합니다.", date: "2021.08.19", category: "공지" },
  { id: 2, title: "고사리협동조합 개인정보처리방침", date: "2020.12.14", category: "공지" },
  { id: 3, title: "[2019.10.05] 비운의 왕 단종을 찾아서", date: "2019.10.03", category: "공지" },
  { id: 4, title: "[20190817] 인물로 배우는 우리의 근현대사", date: "2019.08.16", category: "공지" },
  { id: 5, title: "[20190720] 독립운동의 현장을 찾아서", date: "2019.07.16", category: "공지" },
  { id: 6, title: "2019년 상반기 교육 프로그램 안내", date: "2019.03.01", category: "공지" },
  { id: 7, title: "고사리 협동조합 홈페이지가 새롭게 단장했습니다.", date: "2018.01.15", category: "공지" },
];

export default function NoticePage() {
  return (
    <>
      <PageHero
        title="공지사항"
        description="고사리 협동조합의 소식을 전합니다"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "커뮤니티" },
          { label: "공지사항" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Notice List */}
          <div className="bg-white rounded-2xl shadow-sm border border-[var(--color-border)] overflow-hidden">
            {/* Table Header */}
            <div className="hidden sm:grid grid-cols-[1fr_100px_100px] gap-4 px-6 py-3 bg-[var(--color-warm-bg)] text-sm font-medium text-[var(--color-text-light)] border-b border-[var(--color-border)]">
              <span>제목</span>
              <span className="text-center">분류</span>
              <span className="text-center">날짜</span>
            </div>
            {/* Rows */}
            <div className="divide-y divide-[var(--color-border)]">
              {NOTICES.map((notice) => (
                <Link
                  key={notice.id}
                  href="/community/notice"
                  className="grid grid-cols-1 sm:grid-cols-[1fr_100px_100px] gap-1 sm:gap-4 px-6 py-4 hover:bg-[var(--color-warm-bg)] transition-colors"
                >
                  <span className="text-sm text-[var(--color-text)] font-medium">
                    {notice.title}
                  </span>
                  <span className="text-xs text-center text-[var(--color-primary)] hidden sm:block">
                    <span className="bg-[var(--color-primary)]/10 px-2 py-0.5 rounded-full">
                      {notice.category}
                    </span>
                  </span>
                  <span className="text-xs text-[var(--color-text-light)] sm:text-center">
                    {notice.date}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Pagination placeholder */}
          <div className="mt-8 flex justify-center gap-2">
            {[1].map((num) => (
              <span
                key={num}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium"
              >
                {num}
              </span>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-[var(--color-text-light)]">
            * 게시판 기능은 백엔드 연동 후 활성화됩니다.
          </p>
        </div>
      </section>
    </>
  );
}
