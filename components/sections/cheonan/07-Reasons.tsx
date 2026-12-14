/* 07 Reasons · 선택 이유 (원본 "Section 07 이유") — 내부여백 100px 20px 60px 20px, 요소 간격 30px [확인]
   카드 좌우 추가 여백 18px, 카드 사이 10px [측정] */
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ReasonCard } from "@/components/ui/ReasonCard";
import { reasons as c } from "@/content/cheonan";

export function Reasons() {
  return (
    <Section id="reasons" name="07 Reasons" pad="--pad-reasons" gap="--gap-reasons" className="bg-page" labelledBy="reasons-title">
      <Reveal>
        <SectionHeading id="reasons-title" title={c.title} titleStyle="soft" />
      </Reveal>
      <ol className="flex flex-col gap-[var(--sp-10)]" style={{ paddingInline: "var(--reasons-list-x)" }}>
        {c.items.map((r) => (
          <Reveal key={r.id} as="li">
            <ReasonCard no={r.no} title={r.title} body={r.body} />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
