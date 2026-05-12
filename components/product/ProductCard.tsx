import Link from "next/link";

import type { Product } from "@/types";

const CATEGORY_STYLES: Record<string, { bg: string; emoji: string }> = {
  electronics: { bg: "bg-blue-100", emoji: "💻" },
  fashion: { bg: "bg-pink-100", emoji: "👗" },
  home: { bg: "bg-yellow-100", emoji: "🏠" },
  beauty: { bg: "bg-purple-100", emoji: "💄" },
  sports: { bg: "bg-green-100", emoji: "⚽" },
  food: { bg: "bg-red-100", emoji: "🍎" },
};

const BADGE_STYLES: Record<string, string> = {
  NEW: "bg-emerald-500",
  SALE: "bg-red-500",
  BEST: "bg-orange-500",
};

interface ProductCardProps {
  product: Product;
}

function formatPrice(price: number): string {
  return price.toLocaleString("ko-KR") + "원";
}

export default function ProductCard({ product }: ProductCardProps) {
  const style = CATEGORY_STYLES[product.category] ?? { bg: "bg-gray-100", emoji: "📦" };
  const discountRate = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
        <div className={`relative ${style.bg} aspect-square flex items-center justify-center text-7xl`}>
          {style.emoji}
          {product.badge && (
            <span
              className={`absolute top-3 left-3 ${BADGE_STYLES[product.badge]} text-white text-xs font-bold px-2 py-1 rounded-full`}
            >
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-4">
          <p className="text-xs text-gray-400 mb-1">{product.category}</p>
          <h3 className="text-sm font-medium text-gray-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>

          <div className="mt-3">
            {product.originalPrice && (
              <p className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</p>
            )}
            <div className="flex items-baseline gap-1.5">
              {discountRate && (
                <span className="text-red-500 font-bold text-sm">{discountRate}%</span>
              )}
              <span className="text-base font-bold text-gray-900">{formatPrice(product.price)}</span>
            </div>
          </div>

          <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
            <span className="text-yellow-400">★</span>
            <span>{product.rating}</span>
            <span>({product.reviewCount.toLocaleString()})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
