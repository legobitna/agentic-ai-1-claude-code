import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartItem, Product } from "@/types";

interface AddItemResult {
  success: boolean;
  message?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => AddItemResult;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalCount: () => number;
  totalPrice: () => number;
}

export const selectItems = (state: CartStore) => state.items;
export const selectAddItem = (state: CartStore) => state.addItem;
export const selectRemoveItem = (state: CartStore) => state.removeItem;
export const selectUpdateQuantity = (state: CartStore) => state.updateQuantity;
export const selectClearCart = (state: CartStore) => state.clearCart;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity) => {
        const { items } = get();
        const existing = items.find((item) => item.product.id === product.id);
        const currentQty = existing?.quantity ?? 0;

        if (currentQty + quantity > product.stock) {
          return {
            success: false,
            message: `재고가 부족합니다. (남은 재고: ${product.stock - currentQty}개)`,
          };
        }

        set((state) => ({
          items: existing
            ? state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            : [...state.items, { product, quantity }],
        }));

        return { success: true };
      },

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        })),

      clearCart: () => set({ items: [] }),

      totalCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

      totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    }),
    { name: "cart-storage" }
  )
);
