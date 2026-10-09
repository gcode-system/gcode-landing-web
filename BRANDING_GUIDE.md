# 동일한 코드로 다른 상호명 사이트 운영하기

## 1. 상호명: 한 곳에서 변경

이 프로젝트에서는 `src/constants/company.ts`의 `COMPANY_NAME`을 화면 제목, OG 제목, 푸터, 관리자 메뉴, SMS 알림 등에서 공통 사용합니다.

**Vercel에서 각각 다른 상호명을 사용하는 권장 방법:** 서로 다른 Vercel Project의 **Settings → Environment Variables**에서 동일한 키를 서로 다른 값으로 설정합니다.

```text
NEXT_PUBLIC_COMPANY_NAME=새로운상호명
```

변경 후에는 **Redeploy** 해야 합니다. `NEXT_PUBLIC_` 환경변수는 빌드에 포함되므로 같은 배포 안에서 즉시 바뀌지 않습니다. 기존 사이트에는 이 환경변수를 설정하지 않아도 `부경포스넷`이 그대로 표시됩니다.

로컬 복제 사이트에서만 변경하려면 `.env.local`에 같은 키를 추가하고 개발 서버를 다시 실행하세요. `.env.local`은 Git에 업로드하지 마세요. `src/constants/company.ts`에 있는 기본 상호명을 직접 수정할 수도 있지만, **두 Vercel 프로젝트가 같은 Git 브랜치로 배포된다면 각 프로젝트의 환경변수 설정을 사용하는 것이 안전**합니다.

- 원래 사이트에서는 고객 인터뷰 제목에 기존처럼 줄임말 `포스넷`이 표시됩니다.
- 다른 상호명으로 설정하면 고객 인터뷰 제목에도 **전체 새 상호명**이 표시됩니다.
- 상호명 설정은 Firestore 데이터를 변경하거나 이전 데이터를 이관하지 않습니다.

## 2. 직접 교체할 정적 이미지·로고

| 파일 경로 | 사용 위치 |
| --- | --- |
| `public/logo.png` | 상단 헤더, 하단 푸터, 로그인·관리자 로그인 로고 |
| `public/favicon.ico` | 브라우저 탭 아이콘 |
| `public/ogImage.png` | 링크 공유 시 보이는 OG 이미지 (`src/pages/_document.tsx`) |
| `public/20250630_logo.svg`, `public/20250630_symbol.svg`, `public/20250429_symbol.svg` | 별도 보관된 SVG 자산 (현재 코드에서 직접 참조하지 않음; 실제 사용 여부 확인 후 교체) |
| `public/images/home/hero/desktop/*.png`, `public/images/home/hero/mobile/*.png` | 메인 히어로 배경 이미지 |
| `public/images/common/footer/*` | 하단 아이콘·이미지 |
| `public/images/home/map/*` | 메인 지도 이미지 |
| `public/videos/main/hero/video.mp4` | 메인 영상 자산 |

`public/logo.png`는 **파일명과 확장자를 유지한 채 같은 경로로 교체**하면 기존 레이아웃/컴포넌트를 건드릴 필요가 없습니다. 헤더·푸터 등에서 같은 이미지를 사용합니다. 원본 이미지의 비율이 바뀌면 화면 형태는 달라질 수 있으므로 사이즈/비율을 맞춰 준비하세요.

**중요:** 같은 Git 브랜치를 사용하는 Vercel 프로젝트 두 개는 `public` 이미지 파일도 공유합니다. 상호명만 Vercel 환경변수로 따로 바꿀 수 있습니다. **이미지까지 서로 다르게 유지하려면 별도 저장소/브랜치로 분리**하거나 이후 브랜드별 이미지 환경변수 기능을 추가해야 합니다.

## 3. 상호명 설정만으로 바뀌지 않는 곳

두 번째 사업자를 독립적으로 운영하려면 아래 내용을 반드시 확인하고 필요한 부분은 별도로 설정하세요.

- **Firestore 관리자 등록 데이터:** 인사말 HTML, 메인 안내 문구, 제품·프로그램·FAQ·리뷰 등은 Firebase에서 가져옵니다. 에디터 안에 직접 쓴 `부경포스넷`이나 업로드한 이미지/로고 URL은 자동 변환되지 않습니다. 관리자에서 별도로 교체하세요.
- **Firebase:** `initFirebase.ts`, `initFirebaseAdmin.ts`가 참조하는 `NEXT_PUBLIC_FIREBASE_*`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` 환경변수. 같은 프로젝트를 사용하면 **양쪽 사이트가 동일한 Firestore·Storage 데이터와 관리자 변경사항을 공유**합니다. 서로 독립적인 콘텐츠가 필요하면 Firebase 프로젝트와 데이터/Storage/보안 규칙을 별도로 준비해야 합니다.
- **고객센터·주소·이메일·블로그·카카오 채널:** `src/presentation/components/footer/index.tsx`, `src/presentation/components/floatingMenu/index.tsx`, `src/infrastructure/data/pages/user/index.tsx`에 현재 기존 업체 정보가 남아 있습니다.
- **SMS 및 관리자 인증:** `src/pages/api/send-sms.ts`의 `ICODE_*` 환경변수 및 인증 관련 환경변수/설정을 별도로 점검하세요.
- **광고·트래킹:** `src/pages/_document.tsx`의 Meta Pixel 및 도메인 확인 값은 별도 사업자의 설정으로 바꾸어야 합니다.
- **법적 문구:** `src/presentation/features/privacy/index.tsx`, `src/presentation/features/policy/index.tsx`의 정책 문구는 브랜드명만 바뀌므로 **실제 사업자/서비스에 맞게 법적 검토**가 필요합니다.
- **고정 지역 문구:** 홈 파트너·리뷰 제목의 `부산.울산.경남.` / `부.울.경`은 지역 홍보 문구로서 변경하지 않았습니다. 새 업체가 타 지역이라면 별도로 수정하세요.

## 4. 확인 절차

1. Vercel 새 프로젝트 환경변수 `NEXT_PUBLIC_COMPANY_NAME` 설정 후 재배포.
2. 메인(`/`) 파트너·리뷰 문구, 헤더/푸터, `/product`, `/program` 브라우저 탭 제목 확인.
3. `/contact` 문의 → SMS의 상호명 확인 (실전 발송 전 발신·수신 설정 검토).
4. 링크 미리보기 OG 이미지와 제목, 파비콘 확인.
5. 관리자 콘텐츠와 기존 Firestore 이미지 링크에 원래 브랜드가 남았는지 확인.

> 이번 패치는 CSS·레이아웃·라우팅·Firebase 데이터 구조를 변경하지 않습니다.
