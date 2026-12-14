/* 02 Hero · 첫 화면 — 사진 위에 제목·설명·버튼(왼쪽 위)과 약력(오른쪽 아래)을 얹는다 [측정]
   사진 확대·기준점: content/attorneys.ts parkSangwoo.hero.photo / 문구: content/cheonan.ts hero */
import { CoverImage } from "@/components/ui/CoverImage";
import { Lines } from "@/components/ui/Lines";
import { ButtonLink } from "@/components/ui/Button";
import { hero } from "@/content/cheonan";

export function Hero() {
  const p = hero.profile;
  return (
    <section id="hero" data-section="02 Hero" aria-labelledby="hero-title" className="hero relative overflow-hidden bg-page"
      style={{ aspectRatio: "var(--hero-ratio)" }}>
      <CoverImage image={p.photo} priority />

      {/* 왼쪽 위: 제목 3줄 · 설명 · 버튼 (요소 간격 10px [확인]) */}
      <div className="relative flex flex-col items-start text-ink"
        style={{ padding: "var(--hero-text-top) var(--hero-text-x) 0", gap: "var(--gap-hero)" }}>
        <h1 id="hero-title" className="type-hero-title flex flex-col" style={{ gap: "var(--gap-hero)" }}>
          <Lines lines={hero.title} />
        </h1>
        <p className="type-hero-lead">
          <Lines lines={hero.lead} strongClass="font-bold" />
        </p>
        <ButtonLink href={hero.cta.href} className="hero-button">{hero.cta.label}</ButtonLink>
      </div>

      {/* 오른쪽 아래: 이름 · 약력 */}
      <div className="absolute text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.35)]"
        style={{ right: "var(--hero-text-x)", bottom: "var(--hero-profile-bottom)" }}>
        <p className="type-hero-name">{p.label}</p>
        <ul className="type-hero-career mt-[var(--sp-4)]">
          {p.careers.map((c) => (
            <li key={c} className="before:content-['•_']">{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
