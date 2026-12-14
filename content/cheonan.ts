/*
  /cheonan (천안) 페이지 콘텐츠
  ─────────────────────────────────────────────
  • 문구·이미지·링크·반복 목록은 모두 이 파일에서 바꾼다.
  • 변호사 이름·직함·경력·사진은 content/attorneys.ts 에서 바꾼다.
  • 섹션 순서 변경·숨김은 app/cheonan/page.tsx 에서 한다.
  • 여러 줄 문구는 배열의 한 칸이 한 줄이다.
      굵게: { strong: "..." }   형광펜 강조: { mark: "..." }
  • 경력·실적·법률 표현은 운영자 확인 없이 추가·변경하지 않는다.
*/
import type { ImageAsset, Line } from "./types";
import { parkSangwoo, parkSeungsoo, type Person } from "./attorneys";

/* ───────── 01 Header · 상단 바 (화면 위에 고정) ───────── */
export const header = {
  /** 로고 이미지가 생기면 src 지정. null 이면 brandText 글자를 표시 */
  logo: { src: null, alt: "법률사무소 피앤엘" } as ImageAsset,
  brandText: "법률사무소 피앤엘", // [임시] 원본 상단 바 구성 미확인
  /** 상단 바 오른쪽 버튼 — 누르면 상단 상담 폼(#form)으로 스크롤. 숨기려면 null */
  cta: { label: "문의하기", href: "#form" } as { label: string; href: string } | null,
};

/** 화면 아래 고정 상담 버튼 — 원본에는 없어서 app/cheonan/page.tsx 에서 꺼 둠 */
export const floatingCta = { label: "문의 남기기", href: "#form" };

/* ───────── 02 Hero · 첫 화면 ───────── */
export const hero = {
  /** 큰 제목. 한 칸이 한 줄 */
  title: [
    "천안 변호사 박상우",
    "서울대 법대, 검사 출신",
    [{ mark: "40년 법조 경력의 전문성" }],
  ] as Line[],
  lead: [
    [{ strong: "고향 천안" }, "에서 지역주민들을 위한"],
    "최고의 법률 서비스를 제공합니다.",
  ] as Line[],
  cta: { label: "문의 남기기", href: "#form" },
  /** 배경 사진·사진 위 이름·약력은 content/attorneys.ts 의 parkSangwoo.hero 에서 수정 */
  profile: parkSangwoo.hero,
};

/* ───────── 03 PracticeAreas · 형사 분야 ───────── */
export const practiceAreas = {
  intro: ["수많은 경험으로", "형사 사건만을 전문적으로 변호합니다."] as Line[],
  title: "대표적인 형사 분야",
  /** 2칸씩 순서대로 배치. id 는 바꾸지 않는다 */
  items: [
    { id: "sex-crime", label: "성범죄" },
    { id: "fraud", label: "사기" },
    { id: "economic", label: "경제" },
    { id: "violence", label: "폭력" },
    { id: "traffic", label: "교통" },
    { id: "drugs", label: "마약" },
  ],
  closing: ["형사 사건을 가장 잘 아는 변호사,", [{ mark: "바로 '검사 출신 변호사'입니다." }]] as Line[],
};

/* ───────── 04 · 08 Consultation · 상담 폼 (상단·하단 같은 내용) ───────── */
export const consultation = {
  pre: ["신속한 대응이 중요합니다."] as Line[],
  title: ["문의를 남겨주시면", "빠르게 연락드리겠습니다."] as Line[],
};

/* ───────── 05 CaseResults · 사례 (흐르는 카드) ───────── */
export type CaseItem = {
  id: string;
  /** 카드 제목. 한 칸이 한 줄 */
  title: string[];
  /** 제목 아래 작은 설명(선택). 예: "(성착취물제작·배포등)" */
  note?: string;
  /** 빨간 도장 안 결과 문구 */
  result: string;
};

export const caseResults = {
  pre: ["40여년 법조 경력의 전문성"] as Line[],
  title: ["수 많은 사례를 보유하고 있습니다."] as Line[],
  /** 흐르는 속도 (1초에 움직이는 px). 클수록 빠름 */
  speed: 40,
  /**
   * 사례 카드 — 배열 순서대로 오른쪽에서 왼쪽으로 흐른다. 개수 제한 없음.
   * 카드가 적으면 화면을 채울 때까지 자동으로 반복된다.
   * ⚠ 캡처에서 전체 문구가 보인 카드만 넣었다. 나머지 카드 문구를 받으면 아래처럼 추가.
   *   { id: "case-002", title: ["사건명"], note: "(세부 죄명)", result: "결과" },
   */
  items: [
    { id: "case-001", title: ["강제추행 재범"], result: "약식명령(벌금형)" },
  ] as CaseItem[],
};

/* ───────── 06 Attorneys · 전문가들 ───────── */
export const attorneys = {
  /** 표시할 변호사와 순서. 각 사람의 정보는 content/attorneys.ts 에서 수정 */
  list: [parkSangwoo, parkSeungsoo] as Person[],
};

/* ───────── 07 Reasons · 선택 이유 ───────── */
export const reasons = {
  title: [
    ["형사 사건은 ", { strong: "검사 출신" }, ","],
    ["가까운 ", { strong: "변호사" }, "와 함께 하세요."],
  ] as Line[],
  items: [
    {
      id: "close-defense",
      no: "01",
      title: "천안, 가까이에서 '밀착 방어'",
      body: "형사사건은 속도전입니다. 예고 없이 진행되는 압수수색, 긴급체포 상황에서 변호팀이 즉시 달려와 줄 수 있다는 것은 무엇보다 중요합니다.",
    },
    {
      id: "prosecutor-view",
      no: "02",
      title: "검사의 눈으로 사건을 바라봐야 합니다.",
      body: "검사출신 변호사는 사건을 보는 시각부터 다릅니다. 방어 뿐 아니라 필요 시 선제적으로 적극적인 대처를 통해 사건을 해결합니다.",
    },
    {
      id: "local-expertise",
      no: "03",
      title: "오랜 기간 천안과 함께한 ‘지역 전문성'",
      body: "익숙한 수사기관에서 대응하는 것은 중요합니다. 천안 지역에서 10여년 이상 오랫동안 활동한 전문성으로 여러분의 조력자가 되겠습니다.",
    },
  ],
};

/* ───────── 09 Closing · 마무리 문구 ───────── */
export const closing = {
  together: {
    pre: ["최고의 전문성을 가지고 의뢰인과 함께 하겠습니다."] as Line[],
    title: ["저희와 함께하세요."] as Line[],
  },
  message: ["의뢰인과 함께", "반드시 기쁨의 순간을 맞이하겠습니다."] as Line[],
};

/* ───────── 상담 폼 문구 (04·08 공통) ───────── */
export const form = {
  consent: { label: "개인정보 처리방침에 동의합니다.", detailLabel: "[자세히 보기]" },
  fields: {
    name: { label: "성함", placeholder: "성함을 입력해주세요", required: true },
    phone: { label: "연락처", placeholder: "연락처를 입력해주세요", required: true },
    message: { label: "현재 상황에 관하여 남기실 말씀", placeholder: "상황을 간단히 남겨주세요", required: false },
  },
  submit: { idle: "문의 제출", sending: "전송 중…" },
  success: ["문의가 접수되었습니다.", "빠르게 연락드리겠습니다."] as Line[],
  validation: {
    nameRequired: "성함을 입력해 주세요.",
    nameTooLong: "성함은 30자 이내로 입력해 주세요.",
    phoneRequired: "연락처를 입력해 주세요.",
    phoneInvalid: "연락처 형식을 확인해 주세요.",
    messageTooLong: "2000자 이내로 입력해 주세요.",
    agreeRequired: "개인정보 처리방침에 동의해 주세요.",
  },
  errors: {
    not_configured:
      "현재 온라인 접수가 연결되지 않았습니다. 입력하신 내용은 전송되지 않았습니다. 이메일로 문의해 주세요.",
    rate_limited: "짧은 시간에 요청이 많았습니다. 잠시 후 다시 시도해 주세요.",
    duplicate: "같은 내용이 방금 접수되었습니다. 잠시 후 다시 시도해 주세요.",
    too_fast: "잠시 후 다시 제출해 주세요.",
    upstream: "전송에 실패했습니다. 잠시 후 다시 시도하시거나 이메일로 문의해 주세요.",
    network: "네트워크 오류로 전송하지 못했습니다. 연결 상태를 확인해 주세요.",
    fallback: "입력 내용을 확인해 주세요.",
  } as Record<string, string>,
};
