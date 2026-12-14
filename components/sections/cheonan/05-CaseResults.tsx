/* 05 CaseResults · 사례 (원본 "Section 03") — 배경 rgb(250,250,250), 내부여백 60px 0, 요소 간격 24px [확인]
   카드가 오른쪽에서 왼쪽으로 계속 흐르는 티커. 카드 내용·개수·속도: content/cheonan.ts caseResults */
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Ticker } from "@/components/ui/Ticker";
import { caseResults as c } from "@/content/cheonan";
import { linesToText } from "@/components/ui/Lines";

export function CaseResults() {
  return (
    <Section id="cases" name="05 CaseResults" pad="--pad-cases" gap="--gap-cases" className="bg-cases" labelledBy="cases-title">
      <Reveal className="px-[var(--inner-x)]">
        <SectionHeading id="cases-title" pre={c.pre} title={c.title} />
      </Reveal>
      <Ticker items={c.items} speed={c.speed} label={linesToText(c.title)} />
    </Section>
  );
}
