import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <p className="text-white text-lg font-bold">ShopDemo</p>
            <p className="mt-2 text-sm leading-relaxed">
              최고의 상품을 최저가로.
              <br />
              언제 어디서나 쇼핑하세요.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">쇼핑</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">전체 상품</Link></li>
              <li><Link href="/products?sale=true" className="hover:text-white transition-colors">세일</Link></li>
              <li><Link href="/products?badge=NEW" className="hover:text-white transition-colors">신상품</Link></li>
              <li><Link href="/products?badge=BEST" className="hover:text-white transition-colors">베스트</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">고객 지원</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/faq" className="hover:text-white transition-colors">자주 묻는 질문</Link></li>
              <li><Link href="/shipping" className="hover:text-white transition-colors">배송 안내</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">반품 / 교환</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">회사</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">회사 소개</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">개인정보처리방침</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">이용약관</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800 text-sm text-center">
          © 2025 ShopDemo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
