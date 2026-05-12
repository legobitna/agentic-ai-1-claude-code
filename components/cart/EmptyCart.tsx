import Link from "next/link";

export default function EmptyCart() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
      <p className="text-6xl mb-4">🛒</p>
      <h2 className="text-lg font-bold text-gray-900 mb-2">장바구니가 비어 있습니다</h2>
      <p className="text-sm text-gray-500 mb-6">마음에 드는 상품을 담아보세요.</p>
      <Link
        href="/products"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-colors"
      >
        쇼핑 계속하기
      </Link>
    </div>
  );
}
