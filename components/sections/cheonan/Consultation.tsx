/* 상담 폼 블록 — 04(상단)·08(하단)이 함께 쓴다. 내용·모양이 같고 앵커 id 만 다르다.
   내부여백 60px 0 [확인], 좌우 20px, 제목 → 폼 48px [측정] */
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultForm } from "@/components/ui/ConsultForm";
import { consultation as c } from "@/content/cheonan";

export function Consultation({ id, name }: { id: string; name: string }) {
  return (
    <Section id={id} name={name} pad="--pad-consult-top" gap="--consult-form-gap" className="bg-page" labelledBy={`${id}-title`}>
      <Reveal className="px-[var(--inner-x)]">
        <SectionHeading id={`${id}-title`} pre={c.pre} title={c.title} />
      </Reveal>
      <div className="px-[var(--inner-x)]">
        <ConsultForm />
      </div>
    </Section>
  );
}
