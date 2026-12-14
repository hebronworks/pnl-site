/* 02 Hero · 첫 화면 — 내부여백 60px 0 60px 0, 요소 간격 10px [확인]
   대표 사진(원본 864×1413)을 원본 비율 그대로 전체 폭으로 깔고, 위쪽 밝은 하늘 영역에 제목을 얹는다.
   위쪽 60px 여백은 사진 안 문구 시작 위치(--hero-text-top)로 적용. 배치는 원본 캡처 확인 전 [임시]. */
import { Section } from "@/components/layout/Section";
import { Media } from "@/components/ui/Media";
import { Lines } from "@/components/ui/Lines";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { hero } from "@/content/cheonan";

export function Hero() {
  const p = hero.profile;
  return (
    <Section
      id="hero" name="02 Hero" pad="--pad-hero" gap="--gap-hero"
      className="bg-page text-ink" labelledBy="hero-title" style={{ paddingTop: 0 }}
    >
      <div className="relative">
        <Media image={p.photo} ratio="864 / 1413" priority />
        <div
          className="absolute inset-x-0 top-0 px-[var(--inner-x)] text-center"
          style={{ paddingTop: "var(--hero-text-top)" }}
        >
          <p className="type-hero-eyebrow text-sub">{hero.eyebrow}</p>
          <h1 id="hero-title" className="type-hero-title mt-2">{hero.title}</h1>
          <ul className="type-hero-point mt-3">
            {hero.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 px-[var(--inner-x)] text-center">
        <p className="type-card-title">{p.label}</p>
        <ul className="type-career mt-2 text-sub">
          {p.careers.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <Reveal className="mt-6 px-[var(--inner-x)] text-center">
        <p className="type-hero-lead">
          <Lines lines={hero.lead} />
        </p>
        <ButtonLink href={hero.cta.href} className="type-hero-button mt-6">
          {hero.cta.label}
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
