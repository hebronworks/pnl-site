/* 05 CaseResults · 사례 (원본 "Section 03") — 배경 rgb(250,250,250), 내부여백 60px 0 60px 0, 요소 간격 24px [확인]
   슬라이드/흐르는 카드 동작은 원본 녹화 확인 전 미구현. 현재는 2열 정적 배치. */
import { Section } from "@/components/layout/Section";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { CaseCard } from "@/components/ui/CaseCard";
import { caseResults as c } from "@/content/cheonan";

const PLACEHOLDERS = [
  { id: "placeholder-1", image: { src: null, alt: "사건 사례 카드" } },
  { id: "placeholder-2", image: { src: null, alt: "사건 사례 카드" } },
];

export function CaseResults() {
  const cards = c.cases.length ? c.cases : PLACEHOLDERS;
  return (
    <Section id="cases" name="05 CaseResults" pad="--pad-cases" gap="--gap-cases" className="bg-cases" labelledBy="cases-title">
      <Reveal className="px-[var(--inner-x)]">
        <h2 id="cases-title" className="type-section-title">
          <Lines lines={c.title} />
        </h2>
        <p className="type-section-sub mt-2 text-sub">
          <Lines lines={c.sub} />
        </p>
      </Reveal>
      <div className="grid grid-cols-2 gap-3 px-[var(--inner-x)]">
        {cards.map((card) => (
          <CaseCard key={card.id} image={card.image} caption={"caption" in card ? card.caption : undefined} />
        ))}
      </div>
    </Section>
  );
}
