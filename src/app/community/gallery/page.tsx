import PageHero from "@/components/PageHero";
import Link from "next/link";

export const metadata = { title: "갤러리 | 고사리 협동조합" };

const GALLERY_ITEMS = [
  { id: 1, title: "학교말고 향교!! (운계서원 프로그램)", date: "2018.03.07" },
  { id: 2, title: "[경기도박물관] 전시실 속 비밀찾기", date: "2017.10.27" },
  { id: 3, title: "8일간의 이란(페르시아)답사", date: "2017.08.15" },
  { id: 4, title: "한성백제 답사", date: "2017.06.20" },
  { id: 5, title: "구석기 체험교실", date: "2017.05.10" },
  { id: 6, title: "빗살무늬토기 복원 체험", date: "2017.04.22" },
  { id: 7, title: "근현대사 답사 프로그램", date: "2019.08.17" },
  { id: 8, title: "독립운동 현장 답사", date: "2019.07.20" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="포토 갤러리"
        description="고사리 협동조합의 활동 사진을 만나보세요"
        breadcrumb={[
          { label: "홈", href: "/" },
          { label: "커뮤니티" },
          { label: "갤러리" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <Link
                key={item.id}
                href="/community/gallery"
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-[var(--color-border)] hover:shadow-md transition-all"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-[var(--color-accent)]/20 to-[var(--color-primary)]/10 flex items-center justify-center relative overflow-hidden">
                  <span className="text-5xl opacity-30 group-hover:scale-110 transition-transform">
                    🖼️
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-medium text-[var(--color-text)] line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-[var(--color-text-light)]">
                    {item.date}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-12 text-center text-sm text-[var(--color-text-light)]">
            * 갤러리 기능은 백엔드 연동 후 활성화됩니다.
          </p>
        </div>
      </section>
    </>
  );
}
