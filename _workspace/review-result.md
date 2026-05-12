## 코드 리뷰 결과: 장바구니 페이지

### 개요

전반적으로 **합격(APPROVE with minor changes)** 수준의 구현입니다. plan.md의 파일 분해와 의존성 순서를 충실히 따랐고, Server Component 우선 원칙·selector 외부 정의·인터페이스 기반 props·`any` 미사용 등 프로젝트 규칙을 거의 모두 지켰습니다. 타입 체크(`tsc --noEmit`)도 에러 없이 통과합니다.

다만 다음 두 가지가 눈에 띕니다.
1. **재고 정합성 흠집**: `CartItem`에서 `quantity > stock`인 카트 항목이 이미 존재할 때 `QuantityStepper`의 `max`를 `stock`으로 잘라버리고 `+/-` 모두 비활성화 상태로 굳어 사용자가 "재고만큼만 줄이기"조차 못 합니다. 또한 `stock === 0`인 경우 `Math.max(1, stock)`로 max를 1로 끌어올려 "재고 없음 상품을 1개로 변경 가능"한 모순이 생깁니다.
2. **DRY 가벼운 위반**: `CATEGORY_STYLES` 매핑이 `ProductCard`/`ProductDetail`/`CartItem` 세 곳에 복제되어 있고, `formatPrice`도 `lib/format.ts`로 옮긴 뒤 기존 두 파일은 그대로 둔 채 신규 두 파일만 사용합니다. 작업 범위 외라는 결정은 합리적이지만, 후속 작업으로 일괄 마이그레이션 권장.

### 🚨 반드시 수정

**[components/cart/CartItem.tsx:82] `QuantityStepper`의 max가 재고 초과 항목을 가둠**
- 현재: `max={Math.max(1, product.stock)}`
- 문제: persist 상태로 저장되어 있던 카트가 이후 `stock`이 줄어들어 `quantity > stock`이 된 경우, `+`는 물론 `-`도 `value > max`이지만 `disabled`는 `value >= max` 기준이라 동작은 하지만 한 번 줄이면 즉시 `min`까지 떨어지는 등 의도치 않은 UX가 발생합니다. 또한 `stock === 0`이면 `max=1`로 강제되어 "품절 상품인데 1개로 조절 가능"한 모순이 생깁니다.
- → 수정 방향:
  - `max={product.stock}`로 두고, `QuantityStepper` 자체에서 `value > max`일 때 감소 버튼은 활성, 증가 버튼만 비활성 되도록 분리(혹은 `CartItem`에서 stock 0 시 stepper 대신 "재고 없음" 메시지 + 삭제 버튼만 노출).
  - `stock === 0` 분기를 별도로 처리해 "재고 없음 → 삭제 권유" UI로 전환.

**[components/cart/CartView.tsx:34-38] 파생값을 매 렌더에서 reduce로 계산 (forbidden.md "파생 상태는 useMemo로")**
- `forbidden.md`의 "파생 상태는 `useMemo`로 계산" 원칙을 적용해야 합니다. 현재는 `items`가 바뀌지 않아도 부모 리렌더마다 두 번의 reduce가 실행됩니다.
- → 수정 방향: 
```tsx
const totalCount = useMemo(() => items.reduce((s, i) => s + i.quantity, 0), [items]);
const totalPrice = useMemo(() => items.reduce((s, i) => s + i.product.price * i.quantity, 0), [items]);
```
  또는 store에 이미 존재하는 `totalCount()/totalPrice()` getter를 활용(단, getter selector는 매번 새 값을 만들기 때문에 일반적으로 위 useMemo 방식이 더 안전).

### ⚠️ 권장 수정

**[components/cart/CartItem.tsx:10-17] `CATEGORY_STYLES` 중복 (DRY 위반, code-principles "파일 하나 = 하나의 책임" 정신과 충돌)**
- 동일한 매핑이 `ProductCard.tsx:5-12`, `ProductDetail.tsx:8-15`, `CartItem.tsx:10-17` 세 곳에 존재합니다. 한 곳에서 카테고리가 추가되면 세 파일 모두 수정해야 하는 shotgun surgery 패턴입니다.
- → 수정 방향: `lib/category-style.ts`(또는 `lib/category.ts`)에 `getCategoryStyle(category: string)` 함수로 통합 후 모두 import. `ProductDetail`이 `label`을 추가로 사용하므로 반환 타입에 `label?: string`을 포함하거나 `getCategoryStyle`/`getCategoryLabel`을 분리.

**[components/product/ProductCard.tsx:24, components/product/ProductDetail.tsx:23] 기존 `formatPrice` 함수 잔존**
- `lib/format.ts`를 신설했으면서 기존 두 파일은 동일 로직을 로컬 정의로 유지 중입니다. 단일 출처 원칙 위배.
- → 수정 방향: 두 파일에서 로컬 `formatPrice` 제거하고 `import { formatPrice } from "@/lib/format"`로 일괄 교체.

**[store/cartStore.ts:17-18, 71-74] `totalCount`/`totalPrice` getter는 selector로 쓰면 안 됨**
- 두 getter는 `useCartStore((s) => s.totalCount())`처럼 호출하면 **렌더마다 새 number를 반환하지만 deps 비교상 변하지 않으므로 안전**해 보이지만, 실제로는 `state.items`만 바뀌는 게 아니라 어떤 셋팅이든 발생하면 `selector` 결과 비교는 동일이라도 함수 호출 비용이 매번 듭니다. 더 큰 문제는 **selector 외부 정의 규칙(`state-management.md`)을 따르지 못한다는 점**입니다 — `selectTotalCount`/`selectTotalPrice` selector를 노출하지 않았기 때문.
- → 수정 방향: 둘 중 하나로 통일.
  - (a) getter 메서드 제거하고 `CartView`에서 `useMemo`로 파생, 또는
  - (b) `export const selectTotalCount = (s: CartStore) => s.items.reduce(...)`처럼 selector 형태로 통합(getter 메서드 자체 제거).
- 현재 `CartView`도 store 메서드를 호출하지 않고 직접 reduce 하므로, store의 `totalCount`/`totalPrice` 메서드는 **죽은 코드**일 가능성이 큽니다. dead code 제거 권장.

**[components/cart/CartItem.tsx:32-38] `handleChange`의 `next <= 0` 분기는 사실상 도달 불가**
- `QuantityStepper`는 `min=1`이 기본, `CartItem`에서도 `min={1}`을 명시. `decrement`는 `Math.max(min, value-1)` → 1 미만으로 절대 안 떨어짐.
- → 수정 방향: 주석으로 의도(향후 직접 입력 대비)를 명시하거나, 분기 자체 제거. impl-result.md "결정/주의사항"에는 의도가 적혀 있으나 코드에는 그 흔적이 없어 reviewer가 의심하게 됩니다. 한 줄 WHY 주석 권장.

**[components/cart/CartView.tsx:9-19] `CartSkeleton`이 `app/cart/loading.tsx`와 중복**
- 두 스켈레톤이 거의 동일한 마크업을 가집니다. mounted 가드용 인라인 스켈레톤은 이해되지만, 마크업 분리 후 `<CartSkeletonGrid />` 같은 공용 컴포넌트로 추출하는 것이 유지보수에 좋습니다.
- → 수정 방향: `components/cart/CartSkeletonGrid.tsx` 추출 후 `loading.tsx`와 `CartView` 양쪽에서 재사용.

### 💡 제안

- **[components/cart/CartSummary.tsx:13-14] 매직 넘버**: `SHIPPING_FEE`/`FREE_SHIPPING_THRESHOLD`가 컴포넌트 내부 상수. impl-result에서 언급한 대로 `lib/cart-policy.ts` 분리 + 단위 테스트가 가능하도록 빼는 것이 좋습니다(향후 결제 페이지에서도 동일 로직 필요).
- **[components/cart/CartSummary.tsx:46-50] 무료배송 차액 안내 위치**: `dl` 외부에 `<p>`로 두는 대신 `<dd>` 보조 설명으로 dl 내부에 두면 시맨틱이 더 명확합니다.
- **[components/cart/CartItem.tsx:42-48] Link wrapping vs nested Links**: 외곽이 `<article>`인 점은 좋으나, 내부에 같은 상품으로 향하는 `Link`가 두 개(이미지+이름) 있어 스크린리더에서 중복 navigation으로 들립니다. 한쪽에 `aria-hidden`/`tabIndex={-1}`을 부여하거나, 카드 전체를 한 Link로 감싸는 패턴 검토.
- **[components/ui/QuantityStepper.tsx:30] 숫자 너비 고정**: 100단위 수량(`100`)부터 `w-8`을 넘어갈 수 있습니다. `min-w-8` 또는 `w-10` 권장.
- **[app/cart/error.tsx:8] `error` prop 미사용**: digest를 모니터링/표시하지 않으면 `error`를 받아둘 이유가 적습니다. 사용 안 한다면 prop 자체를 destructure에서 빼는 대신 의도적으로 무시 주석을 두는 것이 좋습니다(예: `error.digest` 로깅을 추후 추가).
- **[lib/format.ts:1-3] Intl.NumberFormat 캐싱**: 호출이 많아지면 `new Intl.NumberFormat("ko-KR")` 인스턴스를 모듈 스코프에 캐시하는 편이 약간 더 빠릅니다(미세 최적화).
- **[components/cart/CartView.tsx:23-28] hydration 가드 패턴**: zustand `persist`는 `useHydration` 패턴(`useCartStore.persist.hasHydrated()` 구독)도 가능합니다. mounted 토글보다 의미가 명확합니다.

### ✅ 잘된 점

- **selector 외부 정의(`store/cartStore.ts:21-25`)**: `state-management.md` 규칙을 정확히 준수. `selectItems`/`selectAddItem` 등 5종을 명시적 export로 노출하여 호출부에서 좁은 selector를 사용할 수 있게 함.
- **재고 초과 경고(`CartItem.tsx:88-92`)**: `cart.md`의 "재고 초과 시 경고 표시" 규칙을 충족. 시각적 위계도 적절(빨간 small text).
- **Server/Client 경계 분리**: `app/cart/page.tsx`는 metadata만 정의하는 순수 Server Component, store에 의존하는 컴포넌트만 `"use client"` 부여. `code-principles.md` 원칙 충실.
- **`QuantityStepper` 재사용 컴포넌트화(`components/ui/`)**: `components.md`의 "도메인 비종속 = ui/" 분류를 정확히 적용. props는 `interface`로 선언, 인라인 타입 없음.
- **인터페이스 기반 props + 도메인 타입 재사용**: `CartItemProps`/`CartSummaryProps`/`ErrorProps`/`CartItemListProps` 모두 `interface`로 선언, `types/index.ts`의 `CartItem`/`Product`를 그대로 import해 신규 도메인 타입 추가 없이 처리.
- **금지 사항 준수**: `any`/`any[]`, `eslint-disable`, `@ts-ignore`, `console.log` 모두 미사용.
- **접근성 배려**: `aria-label="수량 감소"`, `aria-label="${product.name} 삭제"`, `<dl>`/`<dt>`/`<dd>` 시맨틱, 빈 카트 시 결제 버튼 `disabled` 처리 모두 양호.
- **무료배송 안내 UX(`CartSummary.tsx:46-50`)**: "X원 더 담으면 무료 배송" 안내는 전환율을 높이는 좋은 패턴.
- **TS/lint 통과**: `tsc --noEmit` 에러 없음, lint 통과 확인.

### 종합 의견

**판정: REQUEST CHANGES (소폭 수정 후 머지)**

- 보안/데이터 손실급 이슈는 없으나, 위 두 가지 🚨 항목(재고 초과 항목의 stepper 잠김, 파생값 useMemo 누락)은 제품 동작/규칙 위반에 해당하므로 수정 후 머지 권장.
- ⚠️ 항목들은 후속 PR로 분리해도 되지만, `CATEGORY_STYLES`/`formatPrice` 중복은 다음 작업 1순위로 처리할 것을 권합니다(앞으로 카트/주문/상세에서 계속 누적될 패턴).
- 💡 항목은 모두 선택 사항. 우선순위는 (a) `lib/cart-policy.ts` 분리 → 결제 페이지 작업 시 재사용, (b) hydration 가드를 `persist.hasHydrated()`로 정리, (c) 카드 nested Link 접근성 정리 순서.

다음 작업 추천 순서:
1. 🚨 두 건 수정 (CartItem stepper / CartView useMemo)
2. `CATEGORY_STYLES`/`formatPrice` 일괄 마이그레이션 (PR 분리)
3. 결제 페이지 작업과 함께 `lib/cart-policy.ts` 분리
4. 헤더 카트 카운트 배지(plan.md 외부 작업) 별도 진행
