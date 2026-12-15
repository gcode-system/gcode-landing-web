# 부경포스넷 업종선택 기능 패치

## 변경 사항

- 사용자 PC/모바일 헤더 첫 번째 메뉴 `업종선택`, 메인 히어로 직후 `어떤 매장을 운영하시나요?` 알약형 링크. 헤더·메인·업종소개가 같은 업종구분 목록을 사용합니다.
- `/industry?type=cafe-bakery` 등: 기존 제품 화면의 탭, 카드, 상·하위 아이템, 상세 모달 및 URL 공유 기능 재사용.
- `/admin/industry-type`: 업종명·영문 URL·순서 변경, 추가 및 삭제. 영문 URL 변경 시 연결된 상·하위 아이템의 업종 값도 동일 트랜잭션으로 변경합니다. 기존 외부 공유 URL은 자동 리다이렉트하지 않습니다. 연결된 아이템이 있으면 업종 삭제가 차단됩니다.
- `/admin/industry`: 업종 선택, 썸네일, 이름, 설명, 순서, URL(slug), 상·하위 아이템, 상세 Tiptap 에디터, FAQ 및 문의 상품 설정.
- 최초 관리자 접근 시 `카페/베이커리`, `음식점`, `뷰티샵`, `술집`, `피트니스` 5개만 등록합니다. 초기화 표식을 사용하므로 모두 삭제해도 다시 생성되지 않습니다. 사용자 페이지는 첫 등록 전에 동일한 5개 기본 링크를 보여줍니다.
- 기존 제품/프로그램 데이터 및 기존 페이지 주소는 변경하지 않습니다. 공용 UI는 industry 옵션에 따라 동작을 분리합니다.

## 데이터 및 권한

- Firestore: `industryTypesRenew` (구분, `__initialized_v1` 초기화 표식 포함), `industriesRenew` (카드). 제품 및 프로그램 컬렉션과 별개입니다.
- `/api/industry/types`: 공개 구분 조회. `/api/admin/industry`: NextAuth JWT의 관리자 role(2 이상)을 확인하는 POST API로 신규 문서 생성/수정/삭제, 본문/FAQ/문의 설정, 이미지 업로드를 처리합니다. 기존 제품의 클라이언트 Firebase 저장 방식은 유지합니다.
- 신규 업종 쓰기는 Admin SDK를 사용하므로 신규 컬렉션에 클라이언트 쓰기 권한을 열 필요가 없습니다. 프로젝트 ZIP에는 실제 Firebase 보안 규칙이 없으므로 기존 규칙에 전체 컬렉션/Storage 경로를 허용하는 와일드카드가 있다면 신규 컬렉션과 `industriesRenew/` 이미지 경로에 대한 직접 클라이언트 쓰기가 허용되지 않도록 검토해야 합니다. Firebase 규칙은 여러 allow 조건이 OR로 평가되므로 광범위한 허용 규칙 자체를 수정해야 할 수 있습니다.
- 기존 환경변수를 그대로 사용합니다. 특히 `NEXTAUTH_SECRET`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` 및 서비스 계정의 Firestore/Storage 쓰기 권한을 확인하세요. 기존 문의 전달은 기존 EmailJS, SMS, contacts 설정을 사용하며 sourcePage를 `/industry`로 구분합니다.
- 서버 업로드는 PNG/JPEG/WebP/GIF, 한 장 3MB 이하로 제한했습니다. 실제 배포 호스트의 API body size 제한도 확인하세요. 기존 제품 에디터의 제한은 그대로 유지했습니다. 안전을 위해 교체/삭제된 업종 이미지는 Storage에서 자동 삭제하지 않습니다(필요 시 미사용 이미지 정리). 기존 상품 이미지에 영향을 주지 않도록 별도 경로를 사용합니다.
- 실제 업종 본문/썸네일은 고객 확정 자료가 없으므로 임의 생성하지 않았습니다. 관리자에서 카드와 상세 내용을 직접 등록하면 공개됩니다.

## 적용 및 확인

1. 이 패치는 변경/추가 파일만 포함합니다. 프로젝트 루트에 덮어쓰고 기존 `.env*`, package.json, package-lock.json, Firebase 데이터는 유지합니다.
2. 의존성이 설치된 로컬 프로젝트에서 다음 명령을 순서대로 실행합니다.

```bash
node scripts/test-industry.cjs
npm run test:program
npx tsc --noEmit
npm run build
npm run dev
```

3. 관리자 로그인 후 `/admin/industry-type` 방문: 5개 초기 데이터 확인. 이름·영문 URL·순서 수정 후 공개 페이지 새로고침하여 헤더/메인/탭 동기화 확인.
4. `/admin/industry`에서 카드 생성(썸네일 필요), 상세페이지 에디터에서 텍스트와 이미지 등록 후 저장. `/industry?type=cafe-bakery`에서 확인. 상·하위 이동 및 FAQ/문의 설정 확인.
5. PC 992/1200/1440px 및 모바일에서 메뉴 겹침, 히어로 하단 알약 버튼, 카드 모달 닫기, 뒤로가기 확인. 기존 제품소개/프로그램소개도 확인.
6. 데이터가 있는 업종 삭제 차단, 관리자 로그아웃 시 API 접근 차단, 이미지 업로드, 실제 이메일/SMS 발송은 테스트 환경에서 확인하세요.

## 검증 범위

이 패치 제작 환경에서 TypeScript/TSX 구문 및 변환 검사, 기존 프로그램 모델 테스트, 신규 모의 Firestore/API 테스트를 실행했습니다. npm 의존성 설치가 완료되지 않아 실제 전체 타입 검사·Next.js 빌드·브라우저 렌더링 및 실제 Firebase/Storage/인증/메일/SMS 통합 테스트는 수행하지 못했습니다. 운영 배포 전 로컬 또는 테스트 환경에서 위 검증을 완료하세요.
