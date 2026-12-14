/* 04 ConsultationTop · 상단 상담 폼 (원본 "Section 04 문의") — 내부여백 60px 0 60px 0, 요소 간격 30px [확인]
   앵커 id="form" 은 '문의 남기기' 이동 대상이므로 바꾸지 않는다. 배경색 미확인 [임시: 흰색] */
import { Section } from "@/components/layout/Section";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultForm } from "@/components/ui/ConsultForm";
import { consultationTop as c } from "@/content/cheonan";

export function ConsultationTop() {
  return (
    <Section id="form" name="04 ConsultationTop" pad="--pad-consult-top" gap="--gap-consult-top" className="bg-page" labelledBy="form-title">
      <Reveal className="px-[var(--inner-x)]">
        <h2 id="form-title" className="type-section-title">
          <Lines lines={c.title} />
        </h2>
        <p className="type-section-sub mt-3 text-sub">
          <Lines lines={c.sub} />
        </p>
      </Reveal>
      <div className="px-[var(--inner-x)]">
        <ConsultForm tone="light" />
      </div>
    </Section>
  );
}
