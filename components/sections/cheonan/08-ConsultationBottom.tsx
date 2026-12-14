/* 08 ConsultationBottom · 하단 상담 폼 (원본 "Section 09") — 내부여백 60px 0 60px 0, 요소 간격 60px [확인]
   04 와 같은 폼 컴포넌트를 재사용한다. 배경색 미확인 [임시: 사례 배경과 같은 밝은 회색] */
import { Section } from "@/components/layout/Section";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultForm } from "@/components/ui/ConsultForm";
import { consultationBottom as c } from "@/content/cheonan";

export function ConsultationBottom() {
  return (
    <Section id="form-bottom" name="08 ConsultationBottom" pad="--pad-consult-bottom" gap="--gap-consult-bottom" className="bg-cases" labelledBy="form-bottom-title">
      <Reveal className="px-[var(--inner-x)]">
        <h2 id="form-bottom-title" className="type-section-title">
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
