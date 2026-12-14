/* 03 PracticeAreas · 형사 분야 (원본 "Section 02") — 내부여백 100px 16px, 요소 간격 30px [확인]
   2열 알약 모양 칩, 테두리 2px [측정] */
import { Section } from "@/components/layout/Section";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { practiceAreas as c } from "@/content/cheonan";

export function PracticeAreas() {
  return (
    <Section id="practice-areas" name="03 PracticeAreas" pad="--pad-practice" gap="--gap-practice" className="bg-page text-center" labelledBy="practice-title">
      <Reveal>
        <p className="type-pre">
          <Lines lines={c.intro} />
        </p>
        <h2 id="practice-title" className="type-heading mt-[var(--sp-8)]">{c.title}</h2>
        <ul className="mt-[var(--sp-16)] grid grid-cols-2 gap-x-[var(--sp-12)] gap-y-[var(--sp-10)]">
          {c.items.map((item) => (
            <li key={item.id}
              className="type-chip flex items-center justify-center rounded-full border-outline bg-white px-[var(--sp-8)]"
              style={{ height: "var(--chip-h)", borderWidth: "var(--chip-border)" }}>
              {item.label}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal>
        <p className="type-pre">
          <Lines lines={c.closing} />
        </p>
      </Reveal>
    </Section>
  );
}
