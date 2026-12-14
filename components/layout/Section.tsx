/**
 * 섹션 공통 틀. id(앵커)·섹션 이름·바깥 내부여백/요소 간격 변수를 받는다.
 * 개발 서버에서 NEXT_PUBLIC_SHOW_SECTIONS=1 이면 섹션 경계와 이름이 보인다(배포 화면에는 표시 안 됨).
 */
const SHOW = process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_SHOW_SECTIONS === "1";

export function Section({
  id,
  name,
  pad,
  gap,
  className = "",
  style,
  children,
  labelledBy,
}: {
  id: string;
  name: string;
  /** tokens.css 의 변수 이름 (예: "--pad-hero") */
  pad: string;
  gap: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      data-section={name}
      aria-labelledby={labelledBy}
      className={`flex flex-col ${SHOW ? "dev-section" : ""} ${className}`}
      style={{ padding: `var(${pad})`, gap: `var(${gap})`, ...style }}
    >
      {SHOW && <span className="dev-section-label">{name}</span>}
      {children}
    </section>
  );
}
