"use client";

import { useEffect, useMemo, useState } from "react";

import CartItemList from "@/components/cart/CartItemList";
import CartSummary from "@/components/cart/CartSummary";
import { selectItems, useCartStore } from "@/store/cartStore";

function CartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
      <div className="lg:col-span-2 flex flex-col gap-3">
        <div className="h-32 bg-gray-200 rounded-2xl" />
        <div className="h-32 bg-gray-200 rounded-2xl" />
      </div>
      <div className="h-72 bg-gray-200 rounded-2xl" />
    </div>
  );
}

export default function CartView() {
  // persist 미들웨어가 클라이언트에서만 localStorage를 읽으므로 hydration mismatch 방지
  const [mounted, setMounted] = useState(false);
  const items = useCartStore(selectItems);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );
  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items],
  );

  if (!mounted) {
    return <CartSkeleton />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <CartItemList items={items} />
      </div>
      <CartSummary
        totalCount={totalCount}
        totalPrice={totalPrice}
        disabled={items.length === 0}
      />
    </div>
  );
}
