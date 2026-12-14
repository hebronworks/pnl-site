/* 09 Closing · 마무리 — 원본 "Section 10 함께하세요"(60px 0 120px 0) + "Section 11"(60px 0 60px 0, 어두운 배경) [확인]
   + 원본 "divider"(푸터 위 1px 구분선, 색 rgb(58,74,67)) */
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { closing as c } from "@/content/cheonan";

export function Closing() {
  return (
    <>
      <Section id="together" name="09 Closing · 함께하세요" pad="--pad-together" gap="--gap-together" className="bg-page">
        <Reveal className="px-[var(--inner-x)]">
          <SectionHeading pre={c.together.pre} title={c.together.title} />
        </Reveal>
      </Section>
      <Section id="closing" name="09 Closing · 메시지" pad="--pad-closing" gap="--gap-closing" className="bg-closing text-center text-white">
        <Reveal className="px-[var(--sp-12)]">
          <p className="type-closing">
            <Lines lines={c.message} />
          </p>
        </Reveal>
      </Section>
      <hr className="m-0 border-0 border-t border-footer-line" aria-hidden="true" />
    </>
  );
}
