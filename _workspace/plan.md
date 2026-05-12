## 구현 계획: 장바구니 페이지

`/cart` 경로에 장바구니 페이지를 추가한다. Server Component를 기본으로 하되, Zustand `cartStore`(localStorage `persist`)를 읽고 수량 변경/삭제 인터랙션이 필요한 부분만 Client Component로 분리한다.

### 파일 목록

| 파일 경로 | 역할 | Server/Client |
|----------|------|--------------|
| `app/cart/page.tsx` | 장바구니 페이지 라우트. 페이지 셸(타이틀, 컨테이너)을 그리고 클라이언트 컴포넌트인 `<CartView />`를 마운트 | Server |
| `app/cart/loading.tsx` | 장바구니 페이지 로딩 스켈레톤 (헤더/리스트/우측 요약 영역 placeholder) | Server |
| `app/cart/error.tsx` | 장바구니 페이지 렌더 오류 fallback. `reset()` 버튼 포함 | Client (`"use client"`) |
| `components/cart/CartView.tsx` | 장바구니 전체 컨테이너. `useCartStore`로 items/총합 selector를 구독하고, hydration 가드(`useEffect`로 mounted 처리)와 빈 카트 분기를 담당. 좌측 `<CartItemList />`, 우측 `<CartSummary />` 레이아웃 조립 | Client |
| `components/cart/CartItemList.tsx` | 카트 아이템 목록을 그리는 컨테이너. `items`를 받아 `<CartItem>`을 매핑, 비어있을 때는 `<EmptyCart />` 렌더 | Client |
| `components/cart/CartItem.tsx` | 단일 카트 행. 상품 이미지(이모지)/이름/가격/수량 컨트롤(±)/소계/삭제 버튼. `updateQuantity`, `removeItem` 호출. 재고 초과 시 경고 메시지 노출 | Client |
| `components/cart/CartSummary.tsx` | 총 수량/총 금액/예상 배송비/결제 예정 금액 표기 + `/checkout` 이동 버튼. items 비어있을 때 disabled 처리 | Client |
| `components/cart/EmptyCart.tsx` | 장바구니 비었을 때 안내 + `/products` 이동 CTA | Server (도메인 컴포넌트지만 store 미참조) |
| `components/ui/QuantityStepper.tsx` | `−` / 수량 / `+` 버튼으로 구성된 재사용 가능한 수량 컨트롤. `value`, `min`, `max`, `onChange` props. (현재 `ProductDetail`에 인라인된 패턴을 추출한 순수 UI) | Client |
| `lib/format.ts` | `formatPrice(price: number): string` 공용 유틸. `ProductCard`/`ProductDetail`에 중복된 가격 포맷 함수를 한 곳으로 통합 | (모듈) |

> 비고: 라우트 그룹 `(shop)` 디렉토리는 아직 존재하지 않고 기존 페이지(`app/page.tsx`, `app/products/...`)도 그룹 없이 평면 구조다. 일관성을 위해 `app/cart/`로 평면 추가한다(필요 시 추후 일괄 그룹화).

### 생성 순서

1. **`lib/format.ts`** — 가격 포맷 유틸을 먼저 추출(이후 `CartItem`, `CartSummary`에서 사용).
2. **`components/ui/QuantityStepper.tsx`** — 도메인 비종속 UI 먼저. `CartItem` 및 추후 `ProductDetail` 리팩토링에서도 재사용 가능하게 분리.
3. **`components/cart/EmptyCart.tsx`** — 의존성 없는 정적 컴포넌트.
4. **`components/cart/CartItem.tsx`** — `useCartStore`의 `updateQuantity` / `removeItem` action만 구독(셀렉터 분리). `QuantityStepper` + `formatPrice` 사용.
5. **`components/cart/CartItemList.tsx`** — `items` 배열을 받아 `CartItem` 반복 렌더 + `EmptyCart` 분기.
6. **`components/cart/CartSummary.tsx`** — `totalCount`, `totalPrice` selector 구독, 결제 페이지 링크 버튼.
7. **`components/cart/CartView.tsx`** — 위 3개를 조립. `useCartStore`에서 `items` 구독 + hydration 가드(`useEffect`로 `mounted` 토글 → 첫 SSR 렌더에서는 스켈레톤/null 반환하여 persist 미반영으로 인한 mismatch 방지).
8. **`app/cart/loading.tsx`** — 정적 스켈레톤.
9. **`app/cart/error.tsx`** — 클라이언트 에러 바운더리.
10. **`app/cart/page.tsx`** — `metadata` 정의 + `<CartView />` 마운트.
11. **검증**: `npx tsc --noEmit` → `npm run lint` 순서로 실행.

### 주의사항

- **Server Component 우선 원칙(code-principles.md)**: `app/cart/page.tsx`는 store에 의존하지 않으므로 Server Component로 유지. `"use client"`는 store/이벤트가 필요한 `CartView`, `CartItemList`, `CartItem`, `CartSummary`, `QuantityStepper`, `error.tsx`에만 부여.
- **Hydration mismatch 방지**: Zustand `persist` 미들웨어는 클라이언트에서 `localStorage`를 읽으므로 SSR 초기 렌더와 하이드레이션 직후 상태가 다르다. `CartView`에서 `useEffect`로 `mounted` 플래그 처리(또는 `useCartStore.persist.hasHydrated()` 활용) — 미마운트 시에는 로딩 스켈레톤과 동일한 placeholder를 렌더.
- **state-management.md**: selector를 컴포넌트 외부에 정의(예: `const selectItems = (s: CartStore) => s.items`)하여 불필요 리렌더 방지. action만 필요한 컴포넌트는 `useCartStore((s) => s.updateQuantity)`처럼 좁은 selector 사용.
- **cart.md 규칙**:
  - 전역 `cartStore` 단일 소스 유지(컴포넌트 내부 상태 복제 금지).
  - 수량 변경/삭제는 즉시 store 업데이트(낙관적 업데이트). 서버 동기화는 추후 API가 추가되면 store action 내부에서 수행 — 지금 단계에서는 클라이언트 상태만 다룬다(별도 mock 서버 호출 추가하지 않음).
  - 재고 초과 입력 시 경고 표시: `+` 버튼은 `quantity >= product.stock`이면 disabled, 직접 입력은 없으므로 별도 검증 불필요. 다만 다른 화면에서 추가된 후 재고가 줄었을 케이스 대비 `quantity > product.stock`이면 카드 하단에 “재고 초과 (남은 N개)” 경고 + 자동 표시.
- **forbidden.md**:
  - `any` / `any[]` 금지, `eslint-disable` / `@ts-ignore` 금지, `console.log` 금지.
  - 파생값(예: 행 소계, 총 결제 금액 표시 텍스트)은 렌더 시점 즉시 계산 또는 `useMemo`로 처리, 불필요한 `useEffect` 금지(hydration 가드 한 곳만 허용).
- **components.md**:
  - `QuantityStepper`는 도메인 비종속(상품 모르는 순수 UI) → `components/ui/`.
  - `CartView`/`CartItemList`/`CartItem`/`CartSummary`/`EmptyCart`는 도메인 컴포넌트 → `components/cart/`.
  - 모든 props는 별도 `interface`로 선언(인라인 타입 금지).
- **typescript.md**:
  - 도메인 타입(`CartItem`, `Product`)은 기존 `types/index.ts` 재사용. 신규 도메인 타입 추가 없음.
  - `formatPrice` 등 공용 함수는 반환 타입 명시.
- **api-routes.md**: 이번 페이지에는 신규 API 라우트가 없다(스토어 단독). 추후 결제 단계에서 별도 계획.
- **checklist.md**: 작업 전/후 `npx tsc --noEmit`, `npm run lint`. 신규 패키지는 사용하지 않는다(zustand는 이미 설치됨).
- **헤더 카운트 배지**: 현재 `Header.tsx`는 Server Component이며 카트 카운트가 표시되지 않는다. 본 계획의 범위에서는 헤더 수정은 제외한다(별도 "Header 카트 배지" 작업으로 분리). 변경하지 않으면 SSR/CSR 흐름이 단순해진다.
- **코드 주석 최소화**: 자명한 코드에는 주석을 달지 않는다. WHY가 있는 부분(예: hydration 가드의 이유)에만 한 줄 주석 허용.

### 재사용 가능한 기존 코드

- `store/cartStore.ts` — `useCartStore`, `addItem`/`removeItem`/`updateQuantity`/`clearCart`/`totalCount`/`totalPrice` 모두 그대로 사용. 신규 action 불필요.
- `types/index.ts` — `CartItem`, `Product` 인터페이스 재사용.
- `lib/mock-data.ts` — 빈 카트 상태 검증용 시드 데이터. (페이지 자체는 store에서만 데이터를 읽음.)
- `components/product/ProductDetail.tsx` 의 가격 포맷 함수(`formatPrice`)와 수량 ±버튼 UI 패턴 — 각각 `lib/format.ts`와 `components/ui/QuantityStepper.tsx`로 추출하여 양쪽에서 공유 가능. (현 단계에서 `ProductDetail` 마이그레이션은 선택사항이지만, 동일 시그니처의 임포트만 교체하는 것이 안전.)
- `app/products/[id]/loading.tsx` / `error.tsx` — 동일한 스타일/구조의 스켈레톤 + 에러 패널 패턴을 그대로 변형하여 `app/cart/loading.tsx` / `error.tsx` 작성.
- `components/layout/Header.tsx` — 이미 `/cart`로의 링크 + 아이콘이 존재하므로 별도 진입점 추가 불필요.
- Tailwind 디자인 토큰(컨테이너 `max-w-7xl mx-auto px-4 sm:px-6`, 카드 `rounded-2xl shadow-sm`, 주요 버튼 `bg-blue-600 ... rounded-xl`, 배지 색상) — 기존 페이지와 시각적 일관성 유지를 위해 동일하게 사용.
