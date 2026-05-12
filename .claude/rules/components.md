# 컴포넌트 규칙

- `components/ui/` — 도메인 의존성 없는 순수 UI 컴포넌트만 (Button, Input, Badge 등)
- `components/product/`, `components/cart/` — 도메인 컴포넌트. Zustand store를 직접 참조해도 됨.
- props 타입은 별도 `interface`로 선언 (인라인 타입 사용 금지)
- 새 컴포넌트를 만들기 전에 `components/ui/`에 재사용 가능한 기존 컴포넌트가 있는지 확인
