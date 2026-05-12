"use client";

import CartItem from "@/components/cart/CartItem";
import EmptyCart from "@/components/cart/EmptyCart";
import type { CartItem as CartItemType } from "@/types";

interface CartItemListProps {
  items: CartItemType[];
}

export default function CartItemList({ items }: CartItemListProps) {
  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.product.id}>
          <CartItem item={item} />
        </li>
      ))}
    </ul>
  );
}
