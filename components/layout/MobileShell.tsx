/**
 * 모든 기기 공통 모바일 열: 폭 = min(화면 폭, 500px), 넓은 화면에서는 가운데 정렬.
 * 고정 상단 바·하단 버튼 높이만큼 위아래 여백을 확보한다(안전 영역 포함).
 * 확대/축소로 500px 을 흉내내지 않는다.
 */
export function MobileShell({ children, bottomSpace = false }: { children: React.ReactNode; bottomSpace?: boolean }) {
  return (
    <main
      id="top"
      className="app-column min-h-dvh bg-page"
      style={{
        paddingTop: "calc(var(--header-h) + var(--safe-top))",
        // 하단 고정 버튼을 켰을 때만 그 높이만큼 아래 여백을 둔다
        paddingBottom: bottomSpace ? "calc(var(--cta-h) + var(--safe-bottom))" : "var(--safe-bottom)",
      }}
    >
      {children}
    </main>
  );
}

/** 고정 요소(상단 바·하단 버튼·모달)를 본문과 같은 500px 열에 맞추는 틀 */
export function FixedColumn({
  edge,
  className = "",
  children,
}: {
  edge: "top" | "bottom";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`fixed inset-x-0 z-40 ${edge === "top" ? "top-0" : "bottom-0 pointer-events-none"} ${className}`}
      style={edge === "top" ? { paddingTop: "var(--safe-top)" } : { paddingBottom: "var(--safe-bottom)" }}
    >
      <div className={`app-column ${edge === "bottom" ? "pointer-events-auto" : ""}`}>{children}</div>
    </div>
  );
}
