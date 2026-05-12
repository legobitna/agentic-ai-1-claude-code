---
name: new-page
description: Next.js App Router 페이지 생성 — Server Component, loading/error, 레이아웃 포함
triggers:
  - 페이지 만들어줘
  - page.tsx 생성
  - 새 페이지 추가
  - new page
  - 화면 만들어줘
argument-hint: "<페이지명> [shop|auth|account|admin]"
---

# New Page

다음 절차로 새 페이지를 생성한다.

## 1. 위치 결정
라우트 그룹을 먼저 결정한다:
- 쇼핑 관련 → `src/app/(shop)/<경로>/page.tsx`
- 인증 관련 → `src/app/(auth)/<경로>/page.tsx`
- 마이페이지 → `src/app/account/<경로>/page.tsx`
- 관리자 → `src/app/admin/<경로>/page.tsx`

## 2. 파일 생성 순서
1. `page.tsx` — 페이지 본체 (Server Component 기본)
2. `loading.tsx` — 스켈레톤 또는 로딩 스피너
3. `error.tsx` — 에러 바운더리 (`'use client'` 필요)

## 3. page.tsx 템플릿
```tsx
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'

export default async function PageName() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/login')

  const data = await prisma.product.findMany()

  return (
    <main>
      {/* 콘텐츠 */}
    </main>
  )
}
```

## 4. 관리자 페이지 추가 규칙
- `session.user.role !== 'ADMIN'`이면 `redirect('/')`
- 레이아웃은 `src/app/admin/layout.tsx`에서 공통 처리

## 5. 체크리스트
- [ ] 클라이언트 상태 불필요하면 Server Component 유지
- [ ] `<Image>` 사용 (`<img>` 태그 금지)
- [ ] `loading.tsx` 생성 완료
- [ ] `error.tsx` 생성 완료
- [ ] 관리자 페이지라면 role 체크 포함
