# TypeScript 규칙

- 모든 도메인 타입은 `types/` 디렉토리에 정의
- API 응답 타입은 `types/api.ts`에, 도메인 모델은 `types/index.ts`에 작성
- `as` 캐스팅은 외부 API 응답 처리 경계에서만 허용
- 함수 반환 타입은 복잡한 경우 명시적으로 선언
