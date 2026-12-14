# 천안 페이지 수정 안내서

개발자가 아니어도 문구·사진·순서를 바꿀 수 있도록 정리한 안내서입니다.
파일은 VS Code 같은 편집기로 열고, 따옴표 `"` 안의 글자만 바꾸면 됩니다.

> 처음이라면 1장(파일 지도)과 7장(수정 후 확인)만 먼저 읽어도 충분합니다.

---

## 1. 파일 지도 — 무엇을 어디서 바꾸나

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 변호사 이름·직함·소속·경력·사진 (첫 화면 대표 사진·약력 포함) | `content/attorneys.ts` |
| 천안 페이지의 제목·본문·버튼·폼 문구·사례·이유 목록, 표시할 변호사와 순서 | `content/cheonan.ts` |
| 상호, 주소, 사업자번호, 이메일, 운영시간, 개인정보·면책약관 링크, 저작권 문구 | `content/site.ts` |
| 섹션 순서, 섹션 숨기기, 하단 고정 버튼 켜고 끄기 | `app/cheonan/page.tsx` |
| 공통 색, 폰트, 글자 크기·두께·행간·자간, 섹션 여백 | `styles/tokens.css` |
| 사진·로고 파일 | `public/images/cheonan/` |
| 섹션 모양(배치) 자체 | `components/sections/cheonan/` (개발자 영역) |

섹션 번호와 이름은 모든 파일에서 같습니다.

| 번호 | 화면 파일 | 콘텐츠 이름 (`content/cheonan.ts`) | 원본 Framer 이름 |
|---|---|---|---|
| 01 | `01-Header.tsx` | `header`, `floatingCta` | Top Bar |
| 02 | `02-Hero.tsx` | `hero` | Hero Section |
| 03 | `03-PracticeAreas.tsx` | `practiceAreas` | Section 02 |
| 04 | `04-ConsultationTop.tsx` (→ `Consultation.tsx`) | `consultation` | Section 04 문의 |
| 05 | `05-CaseResults.tsx` | `caseResults` | Section 03 |
| 06 | `06-Attorneys.tsx` | `attorneys.list` (+ `content/attorneys.ts`) | Section 06 전문가들 |
| 07 | `07-Reasons.tsx` | `reasons` | Section 07 이유 |
| 08 | `08-ConsultationBottom.tsx` (→ `Consultation.tsx`) | `consultation` (04와 같음) | Section 09 |
| 09 | `09-Closing.tsx` | `closing` | Section 10 + Section 11 + divider |
| 10 | `10-Footer.tsx` | (`content/site.ts`) | Section 12 |
| – | 두 폼 공통 | `form` | 상담 폼 |

---

## 2. 제목과 본문 바꾸기

`content/cheonan.ts` 에서 섹션 이름(예: `hero`)을 찾아 따옴표 안을 고칩니다.

**한 줄 문구**
```ts
title: "천안 변호사 박상우",
```

**여러 줄 문구** — 배열의 한 칸이 화면의 한 줄입니다. 줄을 늘리려면 칸을 추가합니다.
```ts
lead: ["고향 천안에서 지역주민들을 위한", "최고의 법률 서비스를 제공합니다."],
```

**일부만 굵게 / 형광펜 강조** — 그 줄을 `[ ]` 로 감싸고, 굵게 할 부분은 `{ strong: "..." }`,
노란 형광펜(밑줄) 강조는 `{ mark: "..." }` 로 씁니다.
```ts
closing: [
  "형사 사건을 가장 잘 아는 변호사,",
  [{ strong: "바로 '검사 출신 변호사'입니다." }],
],
// 한 줄 안에서 일부만 굵게:
["형사 사건은 ", { strong: "검사 출신" }, " 변호사와"],
// 형광펜 강조 (히어로 3번째 줄 등):
[{ mark: "40년 법조 경력의 전문성" }],
```

주의할 점
- HTML 태그(`<br>`, `<b>`)는 쓰지 않습니다. 줄바꿈은 배열 칸으로 합니다.
- 문구 안에 작은따옴표 `'` 는 그대로 써도 됩니다. 큰따옴표 `"` 가 필요하면 `\"` 로 씁니다.
- 각 줄 끝의 쉼표 `,` 를 지우지 마세요.
- 문구가 길어지면 높이는 저절로 늘어납니다(고정 높이 없음).

**상담 폼 문구** (상단·하단 두 폼에 함께 적용): `form` 항목에서 바꿉니다.
- `consent` 동의 문구와 `[자세히 보기]`
- `fields` 칸마다 라벨(`label`), 칸 안 안내(`placeholder`), 필수 표시(`required: true` → 빨간 `*`)
- `submit` 버튼 문구('문의 제출'), `validation`·`errors` 오류 안내
- 폼 위 제목('신속한 대응이 중요합니다.' 등)은 `consultation` 항목입니다. 상단·하단이 같이 바뀝니다.

**페이지 제목·검색 설명**: `content/site.ts` 의 `defaultTitle`, `defaultDescription`.

---

## 3. 사진 바꾸기 (교체·대체 텍스트·크롭 위치)

1. 원본 사진을 `public/images/cheonan/` 에 넣습니다. 파일 이름은 영문·숫자·하이픈 권장
   (예: `attorney-park-sangwoo.jpg`). 권장 이름은 그 폴더의 `README.md` 에 있습니다.
2. `content/cheonan.ts` 에서 해당 사진 항목을 고칩니다.

```ts
portrait: {
  src: "/images/cheonan/attorney-park-sangwoo.png", // public 뒤의 경로. null 이면 자리표시
  alt: "박상우 대표 변호사",                         // 화면을 볼 수 없는 사람에게 읽어주는 설명
  ratio: "800 / 1120",                              // 원본 가로 / 세로 픽셀 → 잘림 없음
  focus: "50% 15%",                                 // 비율을 바꿨을 때 남길 위치(얼굴 쪽)
},
```
변호사 사진은 `content/attorneys.ts`, 사례 사진은 `content/cheonan.ts` 에 있습니다.

**사진을 새 파일로 바꿀 때**: `ratio` 를 새 사진의 가로/세로 픽셀로 고칩니다(파일 정보에서 확인).
그러면 원본 그대로 잘리지 않고 표시됩니다. `ratio` 를 지우면 화면의 기본 비율(3:4)로 잘리며, 이때 `focus` 위치가 남습니다.

**크롭 위치(`focus`)** — "가로% 세로%" 입니다.
- `"50% 50%"` 가운데 기준 (기본)
- `"50% 20%"` 위쪽을 살림 — 인물 얼굴이 잘릴 때
- `"30% 50%"` 왼쪽을 살림

전문가 소개 사진의 최대 폭(현재 340px)과 사진·이름·경력 사이 간격은 `styles/tokens.css` 의 `--attorney-…` 변수에서 바꿉니다.

**첫 화면 대표 사진 확대** (`content/attorneys.ts` → `parkSangwoo.hero.photo`)
```ts
zoom: 1.41,            // 확대 배율. 1 = 틀에 꽉 차는 기본 크기
zoomOrigin: "50% 82%", // 이 지점을 중심으로 확대 (가로% 세로%)
```
인물을 더 크게: `zoom` 을 키움 / 인물을 더 위로: `zoomOrigin` 세로% 를 줄임.

**원형 프로필 사진** (`content/attorneys.ts` → `portrait`)
```ts
zoom: 0.86,   // 원 안 사진 폭 = 원 지름 × 0.86. 키우면 인물이 커짐
offsetY: 0,   // 원 위쪽에서 띄우는 간격(px). 늘리면 인물이 아래로 내려감
```
배경이 투명한 사진을 쓰면 회색 원 배경이 그대로 보입니다.

**로고**: 상단 바는 `content/cheonan.ts` 의 `header.logo.src`, 푸터는 `content/site.ts` 의 `logo.src` 에 경로를 넣으면 글자 대신 로고 이미지가 나옵니다.

⚠ 이용 권한이 확인된 원본만 씁니다. 사진 속에 글자가 박혀 있다면 가능하면 글자 없는 원본을 받아 문구는 콘텐츠 파일에 씁니다.

---

## 4. 변호사·사례·이유 추가/삭제/정렬

목록은 배열이고, **배열 순서대로** 화면에 나옵니다. `{ ... },` 묶음 하나가 항목 하나입니다.

- **정렬**: 묶음 전체(`{` 부터 `},` 까지)를 잘라 원하는 위치에 붙입니다.
- **삭제**: 묶음 전체를 지웁니다.
- **추가**: 기존 묶음을 복사해 붙이고 내용을 고칩니다. `id` 는 다른 항목과 겹치지 않는 영문으로 새로 정합니다(한 번 정한 id 는 바꾸지 않습니다).

**변호사** — 사람별 정보는 `content/attorneys.ts`, 천안 페이지에 누구를 어떤 순서로 보일지는 `content/cheonan.ts` 의 `attorneys.list`.

현재 천안 페이지에는 두 명만 표시합니다.
```ts
list: [parkSangwoo, parkSeungsoo],   // 순서 = 화면 순서
```

`content/attorneys.ts` 에서 한 사람의 묶음은 이렇게 생겼습니다.
```ts
export const parkSeungsoo = {
  id: "park-seungsoo",
  name: "박승수",                       // 띄어쓰기 없는 이름
  displayName: "박 승 수",              // 크게 보이는 이름 (원본 디자인의 글자 사이 띄어쓰기)
  role: "변호사",                       // 직함 — 없으면 이 줄을 지움
  affiliation: "협력 법무법인 피앤엘",   // 이름 위 소속 제목
  affiliationStyle: "partner",          // "main" = 36px, "partner" = 26px
  portrait: { src: "/images/cheonan/attorney-park-seungsoo.png", alt: "박승수 변호사", ratio: "799 / 1198", focus: "50% 10%" },
  careers: ["경력 1", "경력 2"],
};
```
- **박상우 대표의 첫 화면(02 Hero) 사진과 약력**도 같은 파일의 `parkSangwoo.hero` 에 있습니다. 첫 화면 약력은 원본대로 전문가 소개 경력과 따로 관리합니다(첫 화면에는 '제26회 사법시험 합격' 줄이 없음).
- **사람 추가**: 묶음을 복사해 `export const 새이름 = { ... }` 로 만들고 `id` 를 새로 정한 뒤, `content/cheonan.ts` 맨 위 `import { parkSangwoo, parkSeungsoo, ... }` 와 `list` 에 이름을 넣습니다.
- **사람 빼기**: `list` 에서 이름만 지우면 화면에서 빠집니다(정보는 파일에 남겨 둬도 됨).
- 경력은 제공받은 내용만 씁니다. 임의로 추가하지 않습니다.

**사례 카드 (흐르는 카드)** — `content/cheonan.ts` 의 `caseResults`
```ts
speed: 40,   // 1초에 움직이는 거리(px). 클수록 빠름
items: [
  { id: "case-001", title: ["강제추행 재범"], result: "약식명령(벌금형)" },
  { id: "case-002", title: ["사건명"], note: "(세부 죄명)", result: "결과" },
],
```
- 카드는 배열 순서대로 오른쪽에서 왼쪽으로 계속 흐릅니다. 개수 제한이 없고, 적으면 화면을 채울 때까지 자동으로 반복됩니다.
- `title` 은 줄 배열(두 줄이면 `["첫 줄", "둘째 줄"]`), `note` 는 제목 아래 작은 글(없으면 줄 삭제), `result` 는 빨간 도장 안 문구입니다.
- 마우스를 올리면 멈추고, 기기에서 '동작 줄이기'를 켠 사용자에게는 멈춘 채 옆으로 넘겨 보는 줄로 보입니다.

**선택 이유** — `reasons.items` (`no`, `title`, `body`).
**형사 분야** — `practiceAreas.items` (`label`).

---

## 5. 섹션 숨기기·순서 바꾸기

`app/cheonan/page.tsx` 의 `SECTIONS` 목록이 화면 순서입니다.

```ts
{ key: "case-results", Component: CaseResults, visible: true }, // 05 사례
```
- **숨기기**: `visible: true` → `visible: false` (줄은 지우지 말 것)
- **순서**: 줄 전체를 위아래로 옮깁니다.

⚠ `04 ConsultationTop` 의 앵커 `#form` 은 모든 '문의 남기기' 버튼의 이동 대상입니다.
이 섹션을 숨기면 버튼이 갈 곳이 없어지므로, 숨길 때는 `content/cheonan.ts` 의 `href: "#form"` 들을 `"#form-bottom"` 으로 바꿉니다.

**하단 고정 '문의 남기기' 버튼**: 원본에 없어서 꺼 두었습니다. 같은 파일의 `const SHOW_FLOATING_CTA = false;` 를 `true` 로 바꾸면 켜집니다.
**상단 바 오른쪽 버튼**: `content/cheonan.ts` 의 `header.cta` 가 `null` 이면 숨김, `{ label: "문의 남기기", href: "#form" }` 로 바꾸면 보입니다.

**섹션 경계 보기(개발 중에만)**: 프로젝트 폴더에 `.env.local` 파일을 만들고
`NEXT_PUBLIC_SHOW_SECTIONS=1` 한 줄을 넣은 뒤 `npm run dev` 를 다시 실행하면 섹션마다 이름표와 점선이 보입니다. 배포 화면에는 절대 나오지 않습니다.

---

## 6. 공통 색·폰트·글자 크기·여백 바꾸기

모두 `styles/tokens.css` 에 있습니다. 바꾸면 그 값을 쓰는 모든 곳이 함께 바뀝니다.
주석의 `[확인]` 은 Framer 에서 확인한 값, `[측정]` 은 운영자가 준 모바일 캡처에서 잰 값, `[임시]` 는 아직 근거 자료가 없는 값입니다.

**색** — 예: 상단 바 색
```css
--c-topbar: rgb(41, 55, 49);
```

**글자 스타일** — `type-이름` 한 줄에 크기/두께/행간/자간이 모여 있습니다.
```css
.type-attorney-name { font-size: 40px; font-weight: 700; line-height: 1; letter-spacing: -0.03em; }
```
- `font-size` 크기(px), `font-weight` 두께(300 가늘게 ~ 700 굵게), `line-height` 행간(1.3 = 130%), `letter-spacing` 자간(-0.03em = -3%)

**글자 크기 단계** — 모든 글자는 `--fs-12` ~ `--fs-40` 단계 중 하나만 씁니다. 단계 값을 바꾸면 그 단계를 쓰는 곳이 모두 함께 바뀝니다.
**간격 단계** — `--sp-4` ~ `--sp-120`. 섹션 파일에는 숫자를 직접 쓰지 않고 이 단계를 씁니다.
**모서리** — `--radius-sm`(도장) `--radius-md`(히어로 버튼) `--radius-lg`(카드) `--radius-xl`(입력칸·제출 버튼).
**첫 화면(히어로)** — 440px 보다 좁은 폰에서는 사진 위 글자·여백이 화면 폭에 맞춰 같은 비율로 작아집니다(얼굴을 가리지 않도록). 440px 이상에서는 커지지 않습니다. 이 규칙은 `tokens.css` 맨 아래 `.hero` 부분에 있습니다.

**섹션 여백** — 위 오른쪽 아래 왼쪽 순서입니다.
```css
--pad-hero: 60px 0 60px 0;   --gap-hero: 10px;
```
`--pad-…` 은 섹션 안쪽 여백, `--gap-…` 은 섹션 안 요소 사이 간격입니다.

**바깥 여백 색**(넓은 화면에서 500px 양옆): `--c-outside`.

⚠ 다음은 바꾸지 마세요. 모든 화면 폭 규칙이 깨질 수 있습니다.
- `app/globals.css` 의 `.app-column { max-width: 500px }`
- 화면 전체 확대/축소(zoom, scale)로 크기를 맞추는 방식

---

## 7. 미리보기와 배포

**처음 한 번**
```bash
npm install
```

**미리보기**
```bash
npm run dev
```
브라우저에서 http://localhost:3000/cheonan 을 엽니다. 파일을 저장하면 화면이 바로 바뀝니다.

**수정 후 반드시 확인할 폭** — 크롬 개발자 도구(F12) → 기기 모드(Ctrl/Cmd+Shift+M)에서 폭을 직접 입력:
- **390px**, **440px**: 줄바꿈이 원본 캡처와 같은지
- **500px**: 글씨가 커지지 않고 콘텐츠 영역만 넓어지는지
- **넓은 PC 화면(1440px 등)**: 가운데 500px 열만 있고 가로 스크롤이 없는지
- 상단 바·하단 버튼이 본문과 같은 폭인지, 문의 버튼이 폼으로 이동하는지

**배포 전 점검**
```bash
npm run build
```
오류 없이 끝나야 합니다. 빨간 오류가 나오면 대개 따옴표·쉼표·괄호가 빠진 것입니다.

**배포 (Vercel)**
1. 변경 내용을 GitHub 저장소에 올립니다(push).
2. Vercel 이 미리보기 주소를 자동으로 만듭니다. 그 주소에서 위 4개 폭을 다시 확인합니다.
3. 운영자 승인 후 운영 브랜치에 반영합니다.

---

## 8. 법률 문구·개인정보·수신처 수정 시 주의

- **경력·실적·법률 표현**(예: "무죄 다수", "20여년 검찰 재직경력")은 담당 변호사 확인 없이 추가·변경하지 않습니다. 변호사 광고 규정의 적용을 받습니다.
- **광고 필수 표기**(대표변호사, 광고책임변호사, 주소, 사업자번호)는 `content/site.ts` 에 있으며, 지우거나 줄이지 않습니다.
- **개인정보 처리방침·면책약관**: 약관 원문이 바뀌면 링크(`site.links`)도 최신본을 가리키는지 확인합니다. 폼의 '자세히 보기'도 같은 링크를 씁니다.
- **폼 수신처·비밀키는 콘텐츠 파일에 절대 넣지 않습니다.** Vercel 프로젝트 설정 → Environment Variables 의
  `CONSULT_WEBHOOK_URL`, `CONSULT_WEBHOOK_SECRET` 에서만 바꿉니다. 채팅·메일·코드에 붙여넣지 않습니다.
- 수신처를 바꾼 뒤에는 미리보기 주소에서 **실제로 문의가 도착하는지** 테스트 접수로 확인합니다. 화면에 "접수되었습니다"가 떠도 수신 쪽에서 확인하기 전까지는 완료가 아닙니다.
- 이름·연락처·상담 내용을 주소창(URL), 분석 도구, 로그에 남기는 코드를 추가하지 않습니다.
