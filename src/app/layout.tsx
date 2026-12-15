import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const notoSerifKR = Noto_Serif_KR({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["600", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gosaricoop.vercel.app"),
  title: "고사리협동조합 | 우리의 역사를 올바르고 재미있게",
  description:
    "옛 역사를 익힌다(古史肄). 2005년부터 문화유산 현장에서 살아있는 역사교육을 해 온 사회적기업 고사리협동조합입니다. 박물관 교육, 문화유산 활용 프로그램, 선사 유적 체험, 3D 스캔·VR 기록, 교육 영상과 교재를 만듭니다.",
  keywords:
    "고사리협동조합, 역사교육, 문화유산 교육, 박물관 교육, 오이도 선사유적공원, 생생문화재, 선사캠프, 3D 스캔, VR",
  openGraph: {
    title: "고사리협동조합",
    description: "우리의 역사를 올바르고 재미있게 — 문화유산 현장에서 하는 살아있는 역사교육",
    images: ["/photos/large/p15-068.jpg"],
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKR.variable} ${notoSerifKR.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* 첫 그림 전에 움직임 준비 — 움직임 줄이기를 켠 기기는 그대로 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rv')`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
