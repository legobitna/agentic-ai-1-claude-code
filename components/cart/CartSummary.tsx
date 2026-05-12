"use client";

import Link from "next/link";

import { formatPrice } from "@/lib/format";

interface CartSummaryProps {
  totalCount: number;
  totalPrice: number;
  disabled?: boolean;
}

const SHIPPING_FEE = 3000;
const FREE_SHIPPING_THRESHOLD = 50000;

export default function CartSummary({ totalCount, totalPrice, disabled }: CartSummaryProps) {
  const isFreeShipping = totalPrice >= FREE_SHIPPING_THRESHOLD;
  const shipping = totalCount === 0 || isFreeShipping ? 0 : SHIPPING_FEE;
  const payable = totalPrice + shipping;

  return (
    <aside className="bg-white rounded-2xl shadow-sm p-5 sticky top-20">
      <h2 className="text-base font-bold text-gray-900 mb-4">결제 요약</h2>

      <dl className="flex flex-col gap-2 text-sm">
        <div className="flex items-center justify-between text-gray-600">
          <dt>총 상품 수</dt>
          <dd className="font-medium text-gray-900">{totalCount}개</dd>
        </div>
        <div className="flex items-center justify-between text-gray-600">
          <dt>상품 금액</dt>
          <dd className="font-medium text-gray-900">{formatPrice(totalPrice)}</dd>
        </div>
        <div className="flex items-center justify-between text-gray-600">
          <dt>배송비</dt>
          <dd className="font-medium text-gray-900">
            {shipping === 0 ? (
              <span className="text-emerald-600">무료</span>
            ) : (
              formatPrice(shipping)
            )}
          </dd>
        </div>
      </dl>

      {!isFreeShipping && totalCount > 0 && (
        <p className="mt-3 text-xs text-gray-500">
          {formatPrice(FREE_SHIPPING_THRESHOLD - totalPrice)} 더 담으면 무료 배송
        </p>
      )}

      <div className="border-t border-gray-100 mt-4 pt-4 flex items-baseline justify-between">
        <span className="text-sm font-medium text-gray-700">결제 예정 금액</span>
        <span className="text-xl font-bold text-gray-900">{formatPrice(payable)}</span>
      </div>

      {disabled ? (
        <button
          type="button"
          disabled
          className="mt-5 w-full bg-gray-300 text-white py-3 rounded-xl font-semibold cursor-not-allowed"
        >
          결제하기
        </button>
      ) : (
        <Link
          href="/checkout"
          className="mt-5 block w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-center transition-colors"
        >
          결제하기
        </Link>
      )}
    </aside>
  );
}
