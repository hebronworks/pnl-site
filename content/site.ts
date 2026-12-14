/*
  사이트 공통 정보: 상호, 주소, 연락처, 공통 링크
  ─────────────────────────────────────────────
  ⚠ 법률 광고 필수 표기(대표·광고책임변호사, 주소, 사업자번호)를 바꿀 때는
    반드시 운영자/담당 변호사 확인 후 수정한다.
  ⚠ 폼 수신처나 비밀키는 여기에 넣지 않는다. (서버 환경 변수 전용)
*/
import type { ImageAsset } from "./types";

export const site = {
  defaultTitle: "법무법인 피앤엘 P&L",
  defaultDescription:
    "엘리트 검사 출신 박상우 변호사. 좋은 자리를 마다하고, 고향 충청에서 사명감으로 일합니다.",

  /** 로고 이미지. 원본 파일을 받으면 src 를 지정. null 이면 logoText 글자로 표시 */
  logo: { src: null, alt: "P&L" } as ImageAsset,
  logoText: "P&L",

  /** 푸터 상호 */
  firmName: "법률사무소 피앤엘",

  /** 푸터 사업자 정보 — 원문 줄 구성 그대로 */
  businessInfo: [
    "대표변호사 박상우 | 충남 천안시 동남구 청수9로 1 청오법조빌딩 3F 304호 | 광고책임변호사 박상우",
    "| 사업자등록번호 312-27-16101",
  ],

  contact: {
    /** 원문 표기 그대로('피앤앨'). 오탈자 여부 운영자 확인 필요 */
    title: "피앤앨 문의방법",
    hours: "평일: 10:00- 18:00 점심: 12:00 - 13:00",
    emailLabel: "E-MAIL:",
    email: "pnl@lawfirmpnl.co.kr",
  },

  links: {
    /** 약관 이전 후 내부 경로(예: "/privacy-2")로 바꾼다 */
    privacy: { label: "개인정보 처리방침", href: "https://pnllaw.kr/privacy-2" },
    /** 링크 대상 미확인 → href 가 null 이면 글자만 표시 */
    disclaimer: { label: "면책약관", href: null as string | null },
  },

  copyright: "© 2024. P&L LAW. All rights reserved.",
};
