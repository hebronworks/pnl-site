import type { Line } from "@/content/types";
import { Lines } from "./Lines";

/**
 * 섹션 머리말(작은 글) + 제목(큰 글) 공통 블록. 가운데 정렬.
 * 머리말 23px / 제목 27px — 모든 섹션이 같은 단계를 쓴다.
 */
export function SectionHeading({
  pre,
  title,
  id,
  tone = "dark",
  titleStyle = "heading",
  className = "",
}: {
  pre?: Line[];
  title: Line[];
  id?: string;
  tone?: "dark" | "light";
  /** heading = 전체 굵게, soft = 기본은 중간 굵기 + 일부만 { strong } */
  titleStyle?: "heading" | "soft";
  className?: string;
}) {
  return (
    <div className={`text-center ${tone === "light" ? "text-white" : "text-ink"} ${className}`}>
      {pre && (
        <p className="type-pre">
          <Lines lines={pre} />
        </p>
      )}
      <h2 id={id} className={`${titleStyle === "soft" ? "type-heading-soft" : "type-heading"} ${pre ? "mt-[var(--sp-8)]" : ""}`}>
        <Lines lines={title} strongClass="font-black" />
      </h2>
    </div>
  );
}
