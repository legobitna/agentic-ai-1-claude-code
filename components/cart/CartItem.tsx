"use client";

import Link from "next/link";

import QuantityStepper from "@/components/ui/QuantityStepper";
import { formatPrice } from "@/lib/format";
import { selectRemoveItem, selectUpdateQuantity, useCartStore } from "@/store/cartStore";
import type { CartItem as CartItemType } from "@/types";

const CATEGORY_STYLES: Record<string, { bg: string; emoji: string }> = {
  electronics: { bg: "bg-blue-100", emoji: "💻" },
  fashion: { bg: "bg-pink-100", emoji: "👗" },
  home: { bg: "bg-yellow-100", emoji: "🏠" },
  beauty: { bg: "bg-purple-100", emoji: "💄" },
  sports: { bg: "bg-green-100", emoji: "⚽" },
  food: { bg: "bg-red-100", emoji: "🍎" },
};

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore(selectUpdateQuantity);
  const removeItem = useCartStore(selectRemoveItem);

  const { product, quantity } = item;
  const style = CATEGORY_STYLES[product.category] ?? { bg: "bg-gray-100", emoji: "📦" };
  const subtotal = product.price * quantity;
  const isOverStock = quantity > product.stock;

  const handleChange = (next: number) => {
    if (next <= 0) {
      removeItem(product.id);
      return;
    }
    updateQuantity(product.id, next);
  };

  return (
    <article className="bg-white rounded-2xl shadow-sm p-4 sm:p-5 flex gap-4">
      <Link
        href={`/products/${product.id}`}
        className={`shrink-0 ${style.bg} rounded-xl w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center text-4xl sm:text-5xl`}
        aria-label={product.name}
      >
        {style.emoji}
      </Link>

      <div className="flex-1 min-w-0 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-gray-400">{product.category}</p>
            <Link
              href={`/products/${product.id}`}
              className="text-sm sm:text-base font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2"
            >
              {product.name}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => removeItem(product.id)}
            aria-label={`${product.name} 삭제`}
            className="shrink-0 text-gray-400 hover:text-red-500 transition-colors p-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          {product.stock === 0 ? (
            <span className="inline-flex items-center px-3 py-1 rounded-lg bg-gray-100 text-xs font-medium text-gray-500">
              재고 없음
            </span>
          ) : (
            <QuantityStepper
              value={quantity}
              min={1}
              max={product.stock}
              onChange={handleChange}
            />
          )}
          <p className="text-base sm:text-lg font-bold text-gray-900">{formatPrice(subtotal)}</p>
        </div>

        {product.stock === 0 ? (
          <p className="text-xs font-medium text-red-500">
            품절 상품입니다. 삭제 후 다른 상품을 선택해주세요.
          </p>
        ) : (
          isOverStock && (
            <p className="text-xs font-medium text-red-500">
              재고 초과 (남은 재고 {product.stock}개)
            </p>
          )
        )}
      </div>
    </article>
  );
}
