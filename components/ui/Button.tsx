/** 공통 버튼형 링크. 색은 styles/tokens.css 의 --c-button 에서 바꾼다. */
export function ButtonLink({
  href,
  children,
  className = "",
  shape = "pill",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  shape?: "pill" | "block";
}) {
  const shapeCls =
    shape === "pill" ? "h-12 rounded-full px-8" : "h-[52px] w-full rounded-lg";
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center bg-button text-button-text ${shapeCls} ${className}`}
    >
      {children}
    </a>
  );
}
