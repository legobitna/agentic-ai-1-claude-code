---
name: "shop-implement"
description: "shop-planner의 계획(_workspace/plan.md)을 바탕으로 Next.js 쇼핑몰 기능을 구현하는 스킬. TypeScript/Tailwind/Zustand 규칙 적용 후 tsc/lint 검증까지 수행."
---

# 쇼핑몰 기능 구현

## 1. 계획 확인

`_workspace/plan.md`를 읽고 파일 목록과 생성 순서를 파악한다.

## 2. Server/Client 경계

```typescript
// Server Component (기본) — 비동기 fetch, DB 접근
export default async function ProductPage() { ... }

// Client Component — 최소 범위로 분리
"use client";
export default function AddToCartButton({ product }: AddToCartButtonProps) { ... }
```

page.tsx는 Server Component로 유지하고, 인터랙션 부분만 별도 Client 컴포넌트로 분리한다.

## 3. TypeScript 규칙

```typescript
// props 타입은 interface로 선언
interface ProductDetailProps {
  product: Product;
}

// 반환 타입이 복잡하면 명시
interface AddItemResult {
  success: boolean;
  message?: string;
}

// any 금지 — unknown + 타입 좁히기
function parseResponse(data: unknown): Product {
  if (!isProduct(data)) throw new Error("Invalid product");
  return data;
}
```

## 4. Zustand 스토어 패턴

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useXxxStore = create<XxxStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => { ... },
    }),
    {
      name: "xxx-storage",
      partialize: (s) => ({ items: s.items }), // 저장 범위 명시
    }
  )
);

// selector는 스토어 외부에 export (리렌더 최적화)
export const selectTotalCount = (s: XxxStore): number =>
  s.items.reduce((sum, item) => sum + item.quantity, 0);
```

## 5. Import 순서 (lint 규칙)

알파벳 순서로 정렬한다 (패키지 경로 기준):

```typescript
// 외부 패키지
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useState } from "react";

// 내부 @/ (non-type 먼저, 경로 알파벳 순)
import ProductDetail from "@/components/product/ProductDetail";
import { featuredProducts } from "@/lib/mock-data";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";
```

## 6. 스켈레톤 (loading.tsx)

```tsx
export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-3/4 mb-4" />
      <div className="h-4 bg-gray-200 rounded w-1/2" />
    </div>
  );
}
```

## 7. 에러 바운더리 (error.tsx)

```tsx
"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <div className="text-center py-16">
      <h2 className="text-xl font-bold text-gray-900 mb-4">오류가 발생했습니다</h2>
      <button onClick={reset} className="bg-blue-600 text-white px-6 py-2 rounded-lg">
        다시 시도
      </button>
    </div>
  );
}
```

## 8. 검증

```bash
npx tsc --noEmit   # 타입 오류 없어야 함
npm run lint       # ESLint 오류 없어야 함
```

오류 발생 시 즉시 수정 후 재실행. 결과를 `_workspace/impl-result.md`에 저장한다.
