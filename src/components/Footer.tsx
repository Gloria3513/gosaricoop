import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary-dark)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-white font-bold text-lg">고</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">고사리 협동조합</h3>
                <p className="text-sm text-white/60">GOSARI History Coop</p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              역사문화교육 전문 협동조합으로
              <br />
              다양한 교육 프로그램을 제공합니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-[var(--color-accent)]">
              바로가기
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  고사리 소개
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-white transition-colors">
                  문화유산활용연구회
                </Link>
              </li>
              <li>
                <Link href="/materials" className="hover:text-white transition-colors">
                  교구자료실
                </Link>
              </li>
              <li>
                <Link href="/community/notice" className="hover:text-white transition-colors">
                  공지사항
                </Link>
              </li>
              <li>
                <Link href="/community/contact" className="hover:text-white transition-colors">
                  문의하기
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-[var(--color-accent)]">
              연락처
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">&#x1F4CD;</span>
                <span>
                  경기도 용인시 기흥구 구성로 357, B동 612호
                  <br />
                  (청덕동, 용인테크노밸리)
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span>&#x1F4DE;</span>
                <span>031-215-9042</span>
              </li>
              <li className="flex items-center gap-2">
                <span>&#x1F4E0;</span>
                <span>0303-3445-9042</span>
              </li>
              <li className="flex items-center gap-2">
                <span>&#x2709;&#xFE0F;</span>
                <span>funnygosari@naver.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/50">
          <p>COPYRIGHT &copy; since 2014 BY GOSARI history coop. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
