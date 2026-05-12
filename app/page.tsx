import Link from "next/link";

import ProductCard from "@/components/product/ProductCard";
import { categories, featuredProducts } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-36">
          <div className="max-w-xl">
            <span className="inline-block text-blue-400 text-xs font-bold tracking-widest uppercase mb-4">
              New Collection 2025
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
              당신의 일상을
              <br />
              <span className="text-blue-400">특별하게</span>
            </h1>
            <p className="mt-6 text-gray-400 text-lg">
              최고의 상품을 최저가로. 오늘만 특별 할인 진행 중!
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                쇼핑 시작하기
              </Link>
              <Link
                href="/products?sale=true"
                className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white px-8 py-3 rounded-xl font-semibold transition-colors"
              >
                세일 상품 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">카테고리</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-gray-50 transition-colors group"
              >
                <div
                  className={`w-16 h-16 ${cat.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform`}
                >
                  {cat.emoji}
                </div>
                <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                <span className="text-xs text-gray-400">{cat.productCount}개</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">추천 상품</h2>
            <Link href="/products" className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
              전체 보기 →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-blue-200 text-xs font-bold tracking-widest uppercase">Limited Offer</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">지금 가입하면 10% 할인</h2>
          <p className="mt-3 text-blue-200">신규 회원 전용 쿠폰 즉시 발급</p>
          <Link
            href="/signup"
            className="mt-6 inline-block bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-xl font-semibold transition-colors"
          >
            지금 가입하기
          </Link>
        </div>
      </section>
    </>
  );
}
