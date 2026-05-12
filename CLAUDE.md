## 하네스: 쇼핑몰 기능 구현

**목표:** 기능 요청을 Plan → Implement → Review 파이프라인으로 자동 처리한다.

**트리거:** 페이지·컴포넌트·API·스토어 등 기능 구현 요청 시 `shop-feature-builder` 스킬을 사용하라. 단순 질문이나 단일 파일 수정은 직접 응답 가능.

**에이전트:**

- `shop-planner` — 요구사항 분석 및 구현 계획 수립
- `shop-implementer` — 코드 구현 + tsc/lint 검증
- `senior-code-reviewer` — 코드 리뷰 (프로젝트 규칙 준수 여부 검사)

## Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **State Management**: Zustand (장바구니 등 클라이언트 전역 상태)
- **Backend/API**: Next.js API Routes (`app/api/`)

## Architecture

Next.js App Router 기반 구조.

```
app/
├── (shop)/            # 쇼핑몰 라우트 그룹
│   ├── page.tsx       # 메인 홈 (배너, 추천 상품)
│   ├── products/
│   │   ├── page.tsx   # 상품 목록
│   │   └── [id]/
│   │       └── page.tsx  # 상품 상세
│   ├── cart/
│   │   └── page.tsx   # 장바구니
│   └── checkout/
│       └── page.tsx   # 결제
├── api/               # API Routes (서버 엔드포인트)
│   ├── products/
│   └── orders/
├── layout.tsx         # 루트 레이아웃 (헤더/푸터 포함)
└── globals.css

components/
├── ui/                # 버튼, 입력창 등 범용 컴포넌트
├── product/           # 상품 카드, 상품 목록
├── cart/              # 장바구니 관련 컴포넌트
└── layout/            # 헤더, 푸터, 네비게이션

store/                 # Zustand 스토어 (장바구니, 인증)
hooks/                 # 커스텀 훅
services/              # 외부 API 호출 레이어
types/                 # TypeScript 타입 정의
```

Server Component를 기본으로 사용하고, 인터랙션이 필요한 컴포넌트만 `"use client"` 지시어 추가.

## Key Domain Concepts

- **Product**: id, name, price, images, category, stock, description
- **Cart**: 장바구니 항목은 로컬 스토리지에 유지하거나 서버 세션으로 관리
- **Order**: 결제 완료 후 생성되는 주문 엔티티
- **User**: 비로그인 게스트 구매 지원 여부 결정 필요

## Routing Structure

| Path            | Page           |
| --------------- | -------------- |
| `/`             | 메인(홈)       |
| `/products`     | 상품 목록      |
| `/products/:id` | 상품 상세      |
| `/cart`         | 장바구니       |
| `/checkout`     | 결제           |
| `/orders/:id`   | 주문 완료/확인 |

## Shopping Cart Rules

→ `.claude/rules/cart.md` 참조

## Claude Rules

세부 규칙은 `.claude/rules/` 하위 파일에 분리되어 있으며 자동으로 로드됩니다.

| 파일                  | 내용                                            |
| --------------------- | ----------------------------------------------- |
| `code-principles.md`  | Server Component 우선, 타입 안전, 주석 최소화   |
| `components.md`       | ui/ vs 도메인 컴포넌트 구분, props 타입 선언    |
| `typescript.md`       | 타입 위치, as 캐스팅 제한, 반환 타입 명시       |
| `state-management.md` | Zustand 사용 범위, store 파일 분리              |
| `api-routes.md`       | 입력 검증, 응답 형태 통일                       |
| `checklist.md`        | 작업 전 tsc/lint 확인                           |
| `forbidden.md`        | eslint-disable, @ts-ignore, console.log 등 금지 |
| `cart.md`             | 장바구니 상태 관리, 낙관적 업데이트             |

**변경 이력:**
| 날짜 | 변경 내용 | 대상 | 사유 |
|------|----------|------|------|
| 2026-05-11 | 초기 구성 | 전체 | 쇼핑몰 기능 구현 자동화 |
