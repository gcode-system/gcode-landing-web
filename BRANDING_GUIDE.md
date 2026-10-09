# 별도 Git 저장소로 사이트 복제·운영하기

## 운영 구조

- 기존 업체 사이트: 기존 Git repository → 기존 Vercel project
- 신규 업체 사이트: **복제한 별도 Git repository** → **별도 Vercel project**
- 두 사이트는 초기 UI/기능만 같고, 이후 각 저장소에서 독립적으로 수정·배포합니다.
- `NEXT_PUBLIC_COMPANY_NAME` 같은 상호명 환경변수는 **사용하지 않습니다**.

## 1. 새로운 Git 저장소에서 상호명 변경 (단 한 곳)

`src/constants/company.ts`에서 아래 **한 줄만** 수정하세요.

```ts
export const COMPANY_NAME = '새로운상호명';
```

브라우저 탭 제목, OG 제목, 홈페이지 파트너 문구, 인터뷰 제목, 푸터, 관리자 메뉴, SMS 제목 등 코드에서 상호명을 참조하는 영역이 이 상수와 연결되어 있습니다. 인터뷰 제목도 예외 없이 항상 `COMPANY_NAME`의 전체 상호명을 표시합니다.

이전 패치에서 Vercel에 `NEXT_PUBLIC_COMPANY_NAME`을 추가했었다면 더 이상 사용하지 않으므로 제거할 수 있습니다. 새 저장소에는 설정하지 않아도 됩니다.

## 2. 로고·이미지·영상 교체 위치

| 위치 | 용도 |
| --- | --- |
| `public/logo.png` | 헤더/푸터/로그인 등의 로고 |
| `public/favicon.ico` | 탭 아이콘 |
| `public/ogImage.png` | 카카오톡/SNS 공유 이미지 |
| `public/images/home/hero/desktop/` | PC 히어로 이미지 |
| `public/images/home/hero/mobile/` | 모바일 히어로 이미지 |
| `public/images/common/footer/` | 푸터 이미지 |
| `public/images/home/map/` | 지도 이미지 |
| `public/videos/main/hero/video.mp4` | 메인 영상 |

가능하면 같은 파일명과 확장자, 비율로 교체하세요. 다른 비율을 사용하면 표시 방식이 달라질 수 있습니다.

## 3. 별도 운영을 위해 반드시 분리·확인할 항목

**Git/Vercel 분리만으로 데이터까지 분리되지는 않습니다.**

- **Firebase:** 각 사이트에 별도의 Firebase 프로젝트/Firestore/Storage/관리자 인증을 사용하는 것을 권장합니다. Vercel 프로젝트별 `NEXT_PUBLIC_FIREBASE_*`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` 등 Firebase 관련 환경변수를 새 프로젝트 값으로 설정하세요. 그렇지 않으면 콘텐츠·이미지·관리자 데이터가 공유될 수 있습니다.
- **기존 Firestore HTML 콘텐츠:** 관리자 에디터에 저장된 이미지 URL, 상호명 문구는 코드 설정으로 자동 변경되지 않습니다. 신규 Firebase를 구성하면 데이터 이관/초기화도 별도 수행해야 합니다.
- **사업자 정보:** 푸터의 주소·전화번호, 고객센터 연락처, SNS/카카오/블로그 링크, 상담 SMS `ICODE_*` 설정 등은 각각 점검해야 합니다.
- **SEO/트래킹:** `src/pages/_document.tsx`의 Meta Pixel 및 도메인 확인 정보, 공유 이미지 등을 신규 업체에 맞게 확인하세요.
- **약관:** 법적 고지의 사업자 정보와 약관 내용은 실제 사업자에 맞게 검토하세요.
- **지역 문구:** `부산.울산.경남.` 및 `부.울.경`은 기업 상호명이 아닌 지역 홍보 문구이므로 그대로 두었습니다.

## 4. 권장 작업 순서

1. 현재 저장소에 이 패치를 적용하고 커밋합니다.
2. 업데이트된 코드를 **신규 Git 저장소**로 복사합니다. 기존 `.git`, `.env.local`, `.next`, `node_modules`는 복사하지 마세요.
3. 신규 저장소에서 `src/constants/company.ts`의 `COMPANY_NAME` 값만 변경하고 로고/이미지 파일을 교체합니다.
4. 신규 Firebase와 신규 Vercel 프로젝트를 각각 설정합니다.
5. 신규 저장소의 `main` 브랜치를 신규 Vercel 프로젝트에 연결한 뒤 각각 독립적으로 운영합니다.

이번 패치는 상호명 설정만 바꾸고 CSS, 컴포넌트 레이아웃, 페이지 구조, Firebase 모델/데이터를 변경하지 않습니다. `COMPANY_REVIEW_NAME`과 `포스넷`으로 치환하는 예외 처리는 사용하지 않습니다.
