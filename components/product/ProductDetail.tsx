"use client";

import { useState } from "react";

import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";

const CATEGORY_STYLES: Record<string, { bg: string; emoji: string; label: string }> = {
  electronics: { bg: "bg-blue-100", emoji: "💻", label: "전자기기" },
  fashion: { bg: "bg-pink-100", emoji: "👗", label: "패션" },
  home: { bg: "bg-yellow-100", emoji: "🏠", label: "홈&리빙" },
  beauty: { bg: "bg-purple-100", emoji: "💄", label: "뷰티" },
  sports: { bg: "bg-green-100", emoji: "⚽", label: "스포츠" },
  food: { bg: "bg-red-100", emoji: "🍎", label: "식품" },
};

const BADGE_STYLES: Record<string, string> = {
  NEW: "bg-emerald-500",
  SALE: "bg-red-500",
  BEST: "bg-orange-500",
};

function formatPrice(price: number): string {
  return price.toLocaleString("ko-KR") + "원";
}

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const addItem = useCartStore((state) => state.addItem);

  const style = CATEGORY_STYLES[product.category] ?? {
    bg: "bg-gray-100",
    emoji: "📦",
    label: product.category,
  };
  const discountRate = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    const result = addItem(product, quantity);
    setFeedback(
      result.success
        ? { text: "장바구니에 담겼습니다.", ok: true }
        : { text: result.message ?? "장바구니 추가에 실패했습니다.", ok: false }
    );
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* 이미지 영역 */}
        <div
          className={`${style.bg} rounded-2xl aspect-square flex items-center justify-center text-[8rem] relative`}
        >
          {style.emoji}
          {product.badge && (
            <span
              className={`absolute top-4 left-4 ${BADGE_STYLES[product.badge]} text-white text-xs font-bold px-3 py-1 rounded-full`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* 정보 영역 */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-sm text-gray-400">{style.label}</p>
            <h1 className="text-2xl font-bold text-gray-900 mt-1 leading-snug">{product.name}</h1>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="text-yellow-400 text-base">★</span>
            <span className="font-medium">{product.rating}</span>
            <span>({product.reviewCount.toLocaleString()}개 리뷰)</span>
          </div>

          <div className="border-t border-b border-gray-100 py-4">
            {product.originalPrice && (
              <p className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</p>
            )}
            <div className="flex items-baseline gap-2 mt-1">
              {discountRate && (
                <span className="text-xl font-bold text-red-500">{discountRate}%</span>
              )}
              <span className="text-2xl font-bold text-gray-900">{formatPrice(product.price)}</span>
            </div>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

          <p className="text-sm">
            {product.stock > 0 ? (
              <span className="text-emerald-600 font-medium">재고 있음 ({product.stock}개)</span>
            ) : (
              <span className="text-red-500 font-medium">품절</span>
            )}
          </p>

          {/* 수량 선택 */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              −
            </button>
            <span className="w-8 text-center font-semibold text-gray-900">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              disabled={quantity >= product.stock}
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold text-base hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {product.stock === 0 ? "품절" : "장바구니 담기"}
          </button>

          {feedback && (
            <p
              className={`text-sm text-center font-medium ${
                feedback.ok ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
