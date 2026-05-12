---
name: "shop-feature-builder"
description: "쇼핑몰에 새 기능(페이지, 컴포넌트, API 라우트, Zustand 스토어)을 구현하는 오케스트레이터. '~페이지 만들어줘', '~기능 추가해줘', '~컴포넌트 구현해줘', 'API 라우트 만들어줘', '스토어 추가해줘' 등 기능 구현 요청 시 이 스킬을 사용. 기능 보완·수정·재실행도 트리거됨. 단순 질문이나 단일 파일 수정은 직접 응답."
---

# 쇼핑몰 기능 구현 오케스트레이터

## 실행 모드

에이전트 팀 (shop-planner → shop-implementer → senior-code-reviewer 파이프라인)

## Phase 0: 컨텍스트 확인

`_workspace/` 디렉토리 존재 여부를 확인한다:

| 상황 | 조치 |
|------|------|
| `_workspace/` 없음 | 초기 실행 — Phase 1부터 전체 진행 |
| `_workspace/` 있음 + 부분 수정 요청 | 해당 에이전트만 재실행 |
| `_workspace/` 있음 + 새 기능 요청 | `_workspace_prev/`로 이동 후 초기 실행 |

## Phase 1: 팀 구성

```
TeamCreate:
  team_name: "shop-build-team"
  members:
    - shop-planner    (계획 수립)
    - shop-implementer (코드 구현)
    - senior-code-reviewer (코드 리뷰)
```

## Phase 2: 계획 수립 (shop-planner)

```
TaskCreate:
  assignee: shop-planner
  description: "기능 요청 분석 및 구현 계획 수립"
  input: 사용자 기능 요청 텍스트
  output: _workspace/plan.md
```

shop-planner 완료 SendMessage를 기다린다.

## Phase 3: 구현 (shop-implementer)

```
TaskCreate:
  assignee: shop-implementer
  description: "plan.md 기반 코드 구현 + tsc/lint 검증"
  input: _workspace/plan.md
  output: _workspace/impl-result.md
```

shop-implementer 완료 SendMessage를 기다린다.

## Phase 4: 코드 리뷰 (senior-code-reviewer)

```
TaskCreate:
  assignee: senior-code-reviewer
  description: "구현된 코드 전체 리뷰"
  input: _workspace/impl-result.md (파일 목록 기준)
  output: _workspace/review-result.md
```

## Phase 5: 수정 반영 (필요 시)

`_workspace/review-result.md`에 🚨 반드시 수정 항목이 있으면:

```
TaskCreate:
  assignee: shop-implementer
  description: "리뷰 결과 반영 수정"
  input: _workspace/review-result.md
```

수정 후 senior-code-reviewer 재검토 1회 수행.

## Phase 6: 완료 보고

사용자에게 보고:
- 생성/수정된 파일 목록
- tsc/lint 결과
- 리뷰 주요 발견사항
- 남은 권장 수정 사항 (있으면)

## 에러 핸들링

| 상황 | 조치 |
|------|------|
| tsc/lint 실패 | shop-implementer가 즉시 수정, 1회 재시도 |
| 재시도 후 실패 | 실패 내용 명시하고 다음 단계 진행 |
| 에이전트 무응답 | 해당 단계 건너뜀, 보고서에 명시 |

## 테스트 시나리오

**정상 흐름:**
- 입력: "장바구니 페이지 만들어줘"
- 기대: `app/cart/page.tsx`, `loading.tsx`, `error.tsx` 생성 → tsc/lint 통과 → 리뷰 완료

**에러 흐름:**
- 입력: "주문 완료 페이지 만들어줘" (any 타입 실수 발생)
- 기대: tsc 실패 감지 → shop-implementer 수정 → senior-code-reviewer 지적 → 재수정
