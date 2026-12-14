// 명세서 6절 경로 목록. 중복처럼 보여도 삭제하지 않는다. 초안 여부는 Framer 편집 상태 기준.
export const routes = [
  { path: "/", note: "초안 아님 · 미구현", implemented: false },
  { path: "/service1", note: "초안 아님 · 미구현", implemented: false },
  { path: "/service2", note: "초안 · 미구현", implemented: false },
  { path: "/service3", note: "초안 · 미구현", implemented: false },
  { path: "/service4", note: "초안 아님 · 미구현", implemented: false },
  { path: "/cheonan", note: "초안 아님 · 구현 중", implemented: true },
  { path: "/cheonan-2", note: "초안 아님 · 미구현", implemented: false },
  { path: "/submit", note: "초안 아님 · 미구현", implemented: false },
  { path: "/submit-2", note: "초안 아님 · 미구현", implemented: false },
  { path: "/privacy", note: "초안 아님 · 미구현", implemented: false },
  { path: "/privacy-2", note: "초안 아님 · 미구현", implemented: false },
  { path: "/blackbox", note: "초안 아님 · 미구현", implemented: false },
  { path: "/hsps", note: "설문 · 별도 범위", implemented: false },
  { path: "/hsps-survey", note: "설문 · 별도 범위", implemented: false },
] as const;
