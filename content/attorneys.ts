/*
  변호사 정보 — 이름·직함·소속·경력·사진을 이 파일 한곳에서 관리한다.
  ─────────────────────────────────────────────
  • 02 Hero(첫 화면)와 06 Attorneys(전문가 소개)가 모두 이 파일을 읽는다.
  • 천안 페이지에 누구를 어떤 순서로 보일지는 content/cheonan.ts 의 attorneys.list 에서 정한다.
  • 경력은 운영자가 제공한 내용만 쓴다. 임의로 추가하지 않는다.
  • 사진 ratio 는 원본 사진의 가로/세로 픽셀 그대로 → 잘림 없이 원본 비율로 표시된다.
    focus 는 비율을 바꿨을 때 남길 위치(얼굴 쪽)다.
*/
import type { ImageAsset } from "./types";

export type Person = {
  id: string;
  /** 이름 (띄어쓰기 없는 표기) */
  name: string;
  /** 전문가 소개에 크게 표시되는 이름 (원본 디자인의 글자 사이 띄어쓰기 포함) */
  displayName: string;
  /** 직함. 없으면 비워 둔다 */
  role?: string;
  /** 소속 — 전문가 소개에서 이름 위 제목으로 표시 */
  affiliation: string;
  /** 소속 제목 크기: "main" 36px / "partner" 26px */
  affiliationStyle: "main" | "partner";
  /** 전문가 소개용 프로필 사진 (배경 투명 원본, 회색 원 안에 표시) */
  portrait: ImageAsset;
  /** 전문가 소개 경력 (위에서부터 순서대로) */
  careers: string[];
};

export const parkSangwoo = {
  id: "park-sangwoo",
  name: "박상우",
  displayName: "박 상 우",
  role: "대표 변호사",
  affiliation: "천안 법률사무소 피앤엘",
  affiliationStyle: "main",
  portrait: {
    src: "/images/cheonan/attorney-park-sangwoo.png", // 원본 800×1120
    alt: "박상우 대표 변호사",
    ratio: "800 / 1120",
    zoom: 0.86, // 원 안 사진 크기 = 원 지름 × 0.86 (클수록 인물이 커짐) — 캡처 기준
    offsetY: 0, // 원 위쪽에서 사진을 띄우는 간격(px). 늘리면 인물이 아래로 내려감
  },
  careers: [
    "제26회 사법시험 합격",
    "서울대학교 법과대학 졸업",
    "전) 전주지검 남원지청장",
    "전) 부산지방검찰청 형사부장검사",
    "전) 서울고등검찰청 검사 등",
    "20여년 검찰 재직경력",
  ],

  /** 02 Hero(첫 화면)에 쓰는 박상우 대표 정보 — 원본 첫 화면 문구 그대로 */
  hero: {
    label: "박상우 대표변호사",
    photo: {
      src: "/images/cheonan/hero-park-sangwoo-office.png", // 원본 864×1413
      alt: "사무실 책상에 앉은 박상우 대표변호사",
      ratio: "864 / 1413",
      focus: "50% 50%",
      zoom: 1.41, // 캡처와 같은 확대 — 인물이 크게 보이도록
      zoomOrigin: "50% 82%", // 확대 기준점(책상 쪽)
    } as ImageAsset,
    careers: [
      "서울대학교 법과대학 졸업",
      "전) 전주지검 남원지청장",
      "전) 부산지방검찰청 형사부장검사",
      "전) 서울고등검찰청 검사 등",
      "20여년 검찰 재직경력",
    ],
  },
} satisfies Person & { hero: unknown };

export const parkSeungsoo = {
  id: "park-seungsoo",
  name: "박승수",
  displayName: "박 승 수",
  role: "변호사",
  affiliation: "협력 법무법인 피앤엘",
  affiliationStyle: "partner",
  portrait: {
    src: "/images/cheonan/attorney-park-seungsoo.png", // 원본 799×1198
    alt: "박승수 변호사",
    ratio: "799 / 1198",
    zoom: 0.82,
    offsetY: 22,
  },
  careers: [
    "고려대학교 법과대학 법학과",
    "현) 법무법인 피앤엘",
    "전) 법무법인 태신",
    "강제추행, 성폭법위반 등 수사단계 무혐의 다수",
    "형사사건 공판단계 무죄 다수",
  ],
} satisfies Person;
