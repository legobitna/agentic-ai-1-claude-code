import type { Metadata } from "next";

import CartView from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "장바구니",
  description: "담아둔 상품을 확인하고 결제를 진행하세요.",
};

export default function CartPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">장바구니</h1>
      <CartView />
    </div>
  );
}
