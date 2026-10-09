# 프로그램소개 계층형 관리 패치

## 적용되는 화면

- `/program`: 프로그램 구분별 카드(3열), 상위 카드에서 하위 카드로 이동, 상세 모달, URL 공유(`type`, `category`, `program`), FAQ 및 선택형 문의 폼.
- `/admin/program`: 제품 관리 화면과 동일한 카드용 썸네일, 구분, 상위 아이템, URL(slug), 이름, 설명, 순서, 상세 에디터, FAQ, 문의 항목 관리. 상위·하위 아이템은 같은 목록에서 들여쓰기로 표시. 하위 아이템을 남긴 상태에서 상위 아이템 삭제 불가.
- `/admin/program-type`: 프로그램 구분 이름/순서 관리. **기존 프로그램 구분 가져오기** 버튼으로 레거시 탭을 한번에 등록할 수 있음.
- `/admin/program/[id]`: Tiptap HTML 상세 에디터. 기존 `imgUrl` 이미지를 본문 상단에 보여주고, 저장할 때 `content`에 보존함. 원본 이미지는 삭제하지 않음.
- `/admin/program/[id]/faq`, `/admin/program/[id]/inquiry`: 프로그램별 FAQ/문의 항목 관리.
- PC·모바일 상단 메뉴: `programTypesRenew`의 프로그램 구분을 사용. 신규 컬렉션이 비어 있으면 기존 `programsRenew`의 `type`/`title`을 사용.

## Firestore

새 컬렉션 `programTypesRenew`:

```json
{
  "id": "uuid",
  "type": "food",
  "title": "외식업",
  "order": 1,
  "createdAt": "ISO timestamp",
  "updatedAt": "ISO timestamp"
}
```

기존 컬렉션 `programsRenew` (문서는 그대로 유지):

```json
{
  "id": "uuid",
  "type": "food",
  "name": "프로그램 카드명",
  "desc": "카드 설명",
  "parentId": "상위 프로그램 id (없으면 빈 문자열)",
  "slug": "card-url",
  "thumbnailUrl": "Firebase Storage 다운로드 URL",
  "content": "<p>상세 HTML</p>",
  "order": 1,
  "faqTitle": "FAQ",
  "faqs": [],
  "inquiryEnabled": true,
  "inquiryPrograms": [],
  "createdAt": "ISO timestamp",
  "updatedAt": "ISO timestamp"
}
```

`parentId`는 같은 `type` 안의 **최상위 문서 id**로 저장됩니다(기존 slug 참조도 읽기 가능). 최상위 1단계 + 하위 1단계의 구조로, 제품 관리와 같습니다. `slug`는 선택 사항이고 동일 구분/부모 범위 안에서는 중복할 수 없습니다.

기존 `title`, `imgUrl`, `content` 데이터는 유지됩니다. 레거시 `imgUrl`이 본문에 없으면 상세 모달/에디터에 이미지가 추가 표시되고 **상세페이지의 저장하기**를 누르면 본문 HTML에 저장됩니다. 관리자 목록에서 썸네일을 변경해도 이전 본문 이미지를 임의로 삭제하지 않습니다. 읽기 화면은 기존 Firestore 문서를 자동으로 수정하지 않습니다.

## 실제 서비스 적용 시 확인할 사항

1. Firestore 보안 규칙에 `programTypesRenew`의 **공개 조회/관리자 쓰기** 권한을 추가해야 합니다. 첨부한 프로젝트에는 Firestore 규칙 파일이 없고, 이 ZIP은 Firebase 콘솔의 규칙이나 기존 실데이터를 직접 변경하지 않습니다.
2. 관리자 로그인 후 `/admin/program-type`에 가서 **기존 프로그램 구분 가져오기**를 한 번 실행하세요. 기존 데이터는 지우지 않고 구분 문서만 생성합니다.
3. `/admin/program`에서 기존 카드를 확인한 뒤 필요한 썸네일·이름·설명과 상위 프로그램을 관리합니다. 하위 아이템은 상위 아이템과 같은 `type`을 선택해야 합니다.
4. 레거시 이미지를 HTML에 영구 포함하려면 `/admin/program/[id]`에서 이미지가 표시되는 것을 확인하고 **저장하기**를 누르세요.
5. 환경변수/Firebase Storage 규칙/이메일·SMS 환경설정을 점검하고, 개발 서버에서 카드·모달·업로드·FAQ·문의 폼을 검증하세요.

## 확인 명령

```bash
npm run test:program
npx tsc --noEmit
npm run build
```

기존 콘텐츠와 원격 DB가 제공되지 않았으므로 실제 Firebase 인증, 업로드, 메일·SMS 통합 테스트는 배포 환경에서 추가 확인이 필요합니다.
