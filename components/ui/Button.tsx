/** 공통 버튼형 링크. 색은 styles/tokens.css 에서 바꾼다. */
export function ButtonLink({
  href,
  children,
  variant = "hero",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  /** hero = 히어로 '문의 남기기'(120×40) */
  variant?: "hero";
  className?: string;
}) {
  const variants = {
    hero: "type-hero-button h-10 min-w-[120px] rounded-[var(--radius-md)] bg-hero-button px-[var(--sp-20)] text-white",
  };
  return (
    <a href={href} className={`inline-flex items-center justify-center ${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}
