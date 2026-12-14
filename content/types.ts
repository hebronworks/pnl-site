/*
  콘텐츠 파일에서 쓰는 형식 설명. 여기는 보통 수정할 필요가 없다.
*/

/**
 * 한 줄 안의 구간
 * - "문자열"            그냥 글자
 * - { strong: "..." }  굵게
 * - { mark: "..." }    굵게 + 형광펜(노란 밑줄) 강조
 */
export type Segment = string | { strong: string } | { mark: string };

/** 한 줄. 문자열 하나 또는 구간 배열. 여러 줄은 Line[] 로 쓴다. */
export type Line = string | Segment[];

/** 이미지 하나. src 가 null 이면 '원본 자료 필요' 자리표시가 나온다. */
export type ImageAsset = {
  /** public 폴더 기준 경로. 예: "/images/cheonan/hero-park-sangwoo-office.png" */
  src: string | null;
  /** 화면을 볼 수 없는 사람을 위한 설명 문구 */
  alt: string;
  /** 크롭 기준점 (CSS object-position). 예: "50% 20%" = 가로 가운데, 위쪽 20% */
  focus?: string;
  /** 원본 비율 "가로 / 세로" (참고용 기록) */
  ratio?: string;
  /** 확대 배율. 1 = 틀에 꽉 차는 기본 크기, 1.4 = 40% 더 확대 */
  zoom?: number;
  /** 확대 기준점. 예: "50% 80%" — 이 지점을 중심으로 확대된다 */
  zoomOrigin?: string;
  /** (원형 프로필 사진) 원 위쪽에서 사진을 띄우는 간격 px */
  offsetY?: number;
};

export type Link = { label: string; href: string };
