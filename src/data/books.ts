// 전자책 — 쪽 그림은 public/books/<id>/NNN.webp (높이 1400px)
// gosari-10th: 10주년 책자 PDF(내지 47장, 대부분 펼침면) + 앞표지
// yeoncheon-peace · gyeongwon-yeoncheon: 옛 누리집 historycoop.co.kr 플립북(http라 https 누리집에 못 붙임)에서 쪽 그림을 받아 옮김

export type BookPage = { src: string; w: number; h: number };

export type Book = {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  by: string;
  /** spread: 쪽 그림이 이미 펼침면 · single: 한 쪽씩이라 넓은 화면에서 두 쪽씩 붙여 보여 줌 */
  mode: "spread" | "single";
  pages: BookPage[];
  projectIds: string[];
};

const TENTH_DIMS: [number, number][] = [[1084, 1400], [1109, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2187, 1400], [2076, 1400], [4234, 1400], [2187, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [2217, 1400], [1109, 1400]];

const seq = (id: string, n: number, w: number, h: number): BookPage[] =>
  Array.from({ length: n }, (_, i) => ({
    src: `/books/${id}/${String(i + 1).padStart(3, "0")}.webp`,
    w,
    h,
  }));

export const BOOKS: Book[] = [
  {
    id: "gosari-10th",
    title: "고사리협동조합 2023 – 2013",
    subtitle: "설립 10주년 기념 책자",
    year: "2023",
    by: "고사리협동조합",
    mode: "spread",
    pages: TENTH_DIMS.map(([w, h], i) => ({ src: `/books/gosari-10th/${String(i).padStart(3, "0")}.webp`, w, h })),
    projectIds: [],
  },
  {
    id: "yeoncheon-peace",
    title: "연천형 평화·역사 융합체험 디지털 교육 콘텐츠",
    subtitle: "중등용 교육 교재",
    year: "2021",
    by: "경기도연천교육지원청 · 고사리협동조합",
    mode: "single",
    pages: seq("yeoncheon-peace", 32, 989, 1400),
    projectIds: ["textbooks-2021"],
  },
  {
    id: "gyeongwon-yeoncheon",
    title: "연천지역 내 경원선 간이역 기록과 보존",
    subtitle: "경원선 간이역 기록화 사업 결과책",
    year: "2021",
    by: "고사리협동조합 · 경기문화재단 지원",
    mode: "single",
    pages: seq("gyeongwon-yeoncheon", 96, 990, 1400),
    projectIds: ["yeoncheon-station"],
  },
];

export const getBook = (id: string) => BOOKS.find((b) => b.id === id);
export const booksForProject = (projectId: string) => BOOKS.filter((b) => b.projectIds.includes(projectId));
