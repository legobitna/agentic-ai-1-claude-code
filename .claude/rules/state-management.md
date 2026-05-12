# 상태 관리 규칙

- 서버에서 fetch 가능한 데이터는 Zustand에 넣지 않는다 (Server Component에서 직접 fetch)
- Zustand store는 `store/` 디렉토리에 기능별로 파일 분리 (예: `cartStore.ts`, `authStore.ts`)
- store action 내부에서 직접 상태 변이 — selector는 컴포넌트 외부에 정의해 리렌더 최적화
