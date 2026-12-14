/* 03 PracticeAreas · 형사 분야 (원본 "Section 02") — 내부여백 100px 16px 100px 16px, 요소 간격 30px [확인] */
import { Section } from "@/components/layout/Section";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { practiceAreas as c } from "@/content/cheonan";

export function PracticeAreas() {
  return (
    <Section id="practice-areas" name="03 PracticeAreas" pad="--pad-practice" gap="--gap-practice" labelledBy="practice-title">
      <Reveal>
        <h2 id="practice-title" className="type-section-title">
          <Lines lines={c.title} />
        </h2>
      </Reveal>

      <Reveal>
        <p className="type-label text-sub">{c.label}</p>
        <ul className="mt-3 grid grid-cols-3 gap-2.5">
          {c.items.map((item) => (
            <li
              key={item.id}
              className="type-chip flex min-h-16 items-center justify-center rounded-lg border border-line bg-cases px-2 text-center"
            >
              {item.label}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="text-center">
        <p className="type-card-title font-normal">
          <Lines lines={c.closing} strongClass="font-bold" />
        </p>
      </Reveal>
    </Section>
  );
}
