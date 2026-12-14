/* 01 Header · 상단 바 — 화면 위에 고정. 배경 rgb(41,55,49), 좌우 20px [확인]
   구성(로고·버튼)은 원본 캡처 확인 전 [임시]. 버튼은 content/cheonan.ts header.cta 로 켜고 끔 */
import Image from "next/image";
import { FixedColumn } from "@/components/layout/MobileShell";
import { header } from "@/content/cheonan";

export function Header() {
  return (
    <FixedColumn edge="top">
      <header
        className="flex items-center justify-between bg-topbar text-white"
        style={{ height: "var(--header-h)", padding: "var(--pad-topbar)", gap: "var(--gap-topbar)" }}
      >
        <a href="#top" className="flex min-w-0 items-center">
          {header.logo.src ? (
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${header.logo.src}`} alt={header.logo.alt} width={120} height={28} priority className="h-7 w-auto" />
          ) : (
            <span className="truncate text-[15px] font-bold tracking-[-0.04em]">{header.brandText}</span>
          )}
        </a>
        {header.cta && (
          <a href={header.cta.href} className="type-hero-button shrink-0 rounded-full border border-white/40 px-3.5 py-1.5">
            {header.cta.label}
          </a>
        )}
      </header>
    </FixedColumn>
  );
}
