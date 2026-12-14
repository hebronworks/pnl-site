/*
  콘텐츠 파일에서 쓰는 형식 설명. 여기는 보통 수정할 필요가 없다.
*/

/** 한 줄 안의 구간. 그냥 글자는 "문자열", 굵게 강조할 부분은 { strong: "문자열" } */
export type Segment = string | { strong: string };

/** 한 줄. 문자열 하나 또는 구간 배열. 여러 줄은 Line[] 로 쓴다. */
export type Line = string | Segment[];

/** 이미지 하나. src 가 null 이면 '원본 자료 필요' 자리표시가 나온다. */
export type ImageAsset = {
  /** public 폴더 기준 경로. 예: "/images/cheonan/hero-park-sangwoo.jpg" */
  src: string | null;
  /** 화면을 볼 수 없는 사람을 위한 설명 문구 */
  alt: string;
  /** 크롭 기준점 (CSS object-position). 예: "50% 20%" = 가로 가운데, 위쪽 20% */
  focus?: string;
  /** 표시 비율 "가로 / 세로". 원본 픽셀 비율을 넣으면 잘리지 않는다. 없으면 화면 파일의 기본 비율 */
  ratio?: string;
};

export type Link = { label: string; href: string };
