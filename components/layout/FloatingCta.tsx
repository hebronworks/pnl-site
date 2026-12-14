import { FixedColumn } from "./MobileShell";
import { floatingCta } from "@/content/cheonan";

/** 화면 아래 고정 상담 버튼. 입력 중에는 globals.css 규칙으로 숨겨진다. */
export function FloatingCta() {
  return (
    <FixedColumn edge="bottom" className="floating-cta">
      <div className="px-4 pb-3">
        <a
          href={floatingCta.href}
          className="flex w-full items-center justify-center rounded-xl bg-button text-[16px] font-bold tracking-[-0.03em] text-button-text shadow-lg shadow-black/20"
          style={{ height: "calc(var(--cta-h) - 12px)" }}
        >
          {floatingCta.label}
        </a>
      </div>
    </FixedColumn>
  );
}
