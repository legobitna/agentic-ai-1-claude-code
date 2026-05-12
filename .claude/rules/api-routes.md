# API Routes 규칙

- `app/api/` 핸들러는 반드시 입력값 검증 후 처리
- 에러 응답은 `{ error: string }` 형태로 통일
- 성공 응답은 `{ data: T }` 래핑 또는 직접 객체 반환 중 하나로 일관성 유지
