import type { Line } from "@/content/types";

/**
 * 콘텐츠의 줄 배열을 줄바꿈·굵게·형광펜 강조로 렌더링한다. HTML 문자열을 쓰지 않는다.
 *  "문자열" | { strong: "..." } | { mark: "..." }
 */
export function Lines({ lines, strongClass = "font-extrabold" }: { lines: Line[]; strongClass?: string }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {typeof line === "string"
            ? line
            : line.map((seg, j) =>
                typeof seg === "string" ? (
                  <span key={j}>{seg}</span>
                ) : "mark" in seg ? (
                  <mark key={j} className="mark text-inherit">{seg.mark}</mark>
                ) : (
                  <strong key={j} className={strongClass}>{seg.strong}</strong>
                ),
              )}
        </span>
      ))}
    </>
  );
}

/** 줄 배열을 한 문자열로 (aria-label 등) */
export function linesToText(lines: Line[]) {
  return lines
    .map((l) =>
      typeof l === "string"
        ? l
        : l.map((s) => (typeof s === "string" ? s : "mark" in s ? s.mark : s.strong)).join(""),
    )
    .join(" ");
}
