import type { Line } from "@/content/types";

/** 콘텐츠의 줄 배열을 줄바꿈과 강조 구간으로 렌더링한다. HTML 문자열을 쓰지 않는다. */
export function Lines({ lines, strongClass = "font-bold" }: { lines: Line[]; strongClass?: string }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {typeof line === "string"
            ? line
            : line.map((seg, j) =>
                typeof seg === "string" ? (
                  <span key={j}>{seg}</span>
                ) : (
                  <strong key={j} className={strongClass}>
                    {seg.strong}
                  </strong>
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
    .map((l) => (typeof l === "string" ? l : l.map((s) => (typeof s === "string" ? s : s.strong)).join("")))
    .join(" ");
}
