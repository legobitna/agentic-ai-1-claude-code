---
name: "shop-plan"
description: "쇼핑몰 기능 구현 계획을 수립하는 스킬. 기능 요청을 분석하고 Next.js App Router 규칙에 맞는 파일 목록, 역할, 생성 순서를 _workspace/plan.md에 작성한다."
---

# 쇼핑몰 구현 계획 수립

## 1. 프로젝트 규칙 파악

`.claude/rules/` 하위 파일을 모두 읽는다. 기능 유형에 따라 중점 파일:

| 기능 유형 | 중점 규칙 파일 |
|----------|--------------|
| 모든 기능 | `code-principles.md`, `components.md`, `typescript.md` |
| 장바구니/상태 | `state-management.md`, `cart.md` |
| API 라우트 | `api-routes.md` |

## 2. 기존 코드 탐색

기능과 관련된 기존 파일을 탐색한다:

- `types/index.ts` — 재사용 가능한 타입 확인
- `components/ui/` — 재사용 가능한 UI 컴포넌트 확인 (새 컴포넌트 생성 전 필수)
- `store/` — 기존 스토어 확인
- `lib/mock-data.ts` — 데이터 구조 확인

## 3. 파일 목록 결정

### 새 페이지 기능

```
app/{path}/
├── page.tsx       # Server Component (기본)
├── loading.tsx    # 스켈레톤 (animate-pulse)
└── error.tsx      # 에러 바운더리 ("use client")
```

인터랙션이 필요하면 Client 컴포넌트를 분리:

```
components/{domain}/
└── {Name}.tsx     # "use client" — 이벤트 핸들러, 스토어 연결
```

### Zustand 스토어가 필요한 경우

```
store/{feature}Store.ts
```

- 서버에서 fetch 가능한 데이터는 스토어에 넣지 않는다
- `persist` + `partialize`로 로컬스토리지 저장 범위를 items로 제한

### API 라우트가 필요한 경우

```
app/api/{feature}/route.ts
```

- 입력 검증 필수
- 에러 응답: `{ error: string }`
- 성공 응답: `{ data: T }` 또는 직접 객체 (프로젝트 내 일관성 유지)

### 새 타입이 필요한 경우

```
types/index.ts     # 도메인 모델 (Product, CartItem, Order 등)
types/api.ts       # API 응답 타입 (없으면 새로 생성)
```

## 4. 생성 순서 결정

의존성이 있는 파일을 먼저 생성한다:

1. 타입 추가 (`types/`)
2. 스토어 (`store/`)
3. 서비스/훅 (`services/`, `hooks/`)
4. 컴포넌트 (`components/`)
5. 페이지 (`app/`)

## 5. plan.md 작성

`_workspace/plan.md`에 저장:

```markdown
## 구현 계획: {기능명}

### 파일 목록
| 파일 경로 | 역할 | Server/Client |
|----------|------|--------------|
| ... | ... | ... |

### 생성 순서
1. ...

### 주의사항
- ...

### 재사용 가능한 기존 코드
- ...
```
