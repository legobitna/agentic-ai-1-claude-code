# 금지 사항

- `eslint-disable` 주석으로 규칙 우회 금지
- `@ts-ignore` / `@ts-expect-error` 사용 금지 (진짜 불가피한 경우 이유 주석 필수)
- `console.log` 디버그 코드를 커밋에 포함하지 않음
- `any[]` 배열 타입 사용 금지
- 불필요한 `useEffect` 남용 금지 (파생 상태는 `useMemo`로 계산)
