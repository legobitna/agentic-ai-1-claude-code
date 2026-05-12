# 구현 결과: 장바구니 페이지

## 요약

`/cart` 라우트와 관련 컴포넌트/유틸을 plan.md의 의존성 순서대로 추가했다. Server Component 우선 원칙을 유지했고, Zustand `persist` hydration mismatch는 `CartView` 마운트 가드로 처리했다. `tsc --noEmit`, `npm run lint` 모두 통과.

## 생성/수정 파일

| 파일 | 종류 | Server/Client | 비고 |
|------|------|---------------|------|
| `lib/format.ts` | 신규 | (모듈) | `formatPrice(price): string` 공용 유틸 |
| `components/ui/QuantityStepper.tsx` | 신규 | Client | `value/min/max/onChange` 재사용 UI |
| `components/cart/EmptyCart.tsx` | 신규 | Server | 빈 카트 안내 + `/products` CTA |
| `components/cart/CartItem.tsx` | 신규 | Client | 수량/삭제/소계, 재고 초과 경고 |
| `components/cart/CartItemList.tsx` | 신규 | Client | items 매핑, 비어있을 때 `EmptyCart` |
| `components/cart/CartSummary.tsx` | 신규 | Client | 총 수량/금액/배송비/결제 예정 + 결제 링크 |
| `components/cart/CartView.tsx` | 신규 | Client | hydration 가드(`mounted`) + 레이아웃 조립 |
| `app/cart/loading.tsx` | 신규 | Server | 스켈레톤 (헤더 + 리스트 + 요약 placeholder) |
| `app/cart/error.tsx` | 신규 | Client | `reset()` 버튼 포함 에러 fallback |
| `app/cart/page.tsx` | 신규 | Server | `metadata` 정의 + `<CartView />` 마운트 |
| `store/cartStore.ts` | 수정 | - | selector 5종(`selectItems`/`selectAddItem`/`selectRemoveItem`/`selectUpdateQuantity`/`selectClearCart`)을 모듈 외부에 export로 추가 |

## 규칙 준수 사항

- **Server Component 우선** (`code-principles.md`): `app/cart/page.tsx`, `app/cart/loading.tsx`, `EmptyCart`는 Server Component. `"use client"`는 store/이벤트가 필요한 컴포넌트에만 부여.
- **state-management.md**: selector를 store 모듈 외부에 export로 정의(예: `useCartStore(selectItems)`, `useCartStore(selectUpdateQuantity)`)하여 좁은 selector로 리렌더 최적화.
- **Hydration mismatch 방지**: `CartView`에서 `useEffect`로 `mounted` 토글, 미마운트 시 스켈레톤 반환. WHY 한 줄 주석만 포함.
- **cart.md**: 단일 소스(`useCartStore`)에서만 상태 읽음/쓰기. `updateQuantity`/`removeItem`은 즉시 store 업데이트(낙관적). `QuantityStepper`의 `max`를 `product.stock`으로 제한, `quantity > stock`일 때 `CartItem` 하단에 "재고 초과 (남은 재고 N개)" 경고 노출.
- **components.md**: `QuantityStepper`는 도메인 비종속 → `components/ui/`. 카트 도메인 컴포넌트는 `components/cart/`. 모든 props는 별도 `interface`로 선언(인라인 타입 없음).
- **typescript.md**: 도메인 타입은 `types/index.ts`의 `CartItem`/`Product` 재사용(신규 추가 없음). `formatPrice` 반환 타입 명시.
- **forbidden.md**: `any`/`any[]`, `eslint-disable`, `@ts-ignore`, `console.log` 미사용. 파생값(`subtotal`, `totalCount`, `totalPrice`, `payable`)은 렌더 시점 즉시 계산.
- **api-routes.md**: 신규 API 라우트 없음(스토어 단독).
- **Import 순서**: 외부 → `@/components/...` → `@/lib/...` → `@/store/...` → `@/types` (알파벳 순), non-type 먼저 → type. 모든 신규 파일에 적용.

## 검증 결과

- `npx tsc --noEmit`: 출력 없음 (타입 에러 없음)
- `npm run lint`: `✔ No ESLint warnings or errors`
  - 워크스페이스 루트 추론 경고는 기존 환경 문제(`C:\Users\talls\package-lock.json` 다중 lockfile)로, 본 작업 범위 외.
  - `next lint` deprecation 안내는 Next.js 측 일반 메시지.

## 결정/주의사항

- `CartSummary`에 배송비 정책(`SHIPPING_FEE = 3000`, `FREE_SHIPPING_THRESHOLD = 50000`)을 컴포넌트 상수로 인라인. 향후 정책 확장 시 `lib/cart-policy.ts` 등으로 분리 가능.
- `QuantityStepper`의 감소 버튼이 `min(=1)` 도달 시 비활성. 0 이하로 떨어지면 `CartItem.handleChange`에서 `removeItem` 호출 분기는 남겨두었으나 stepper UI 단독으로는 0이 발생하지 않음(향후 직접 입력 추가 대비).
- 헤더 카트 카운트 배지는 plan.md 명시대로 본 작업 범위에서 제외(별도 작업으로 분리 권장).
- `lib/mock-data.ts`/`ProductDetail.tsx` 등 기존 파일은 변경하지 않음(plan.md "선택사항"). 추후 `formatPrice`를 `lib/format.ts`로 일괄 마이그레이션 가능.
