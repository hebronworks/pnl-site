/* 09 Closing · 마무리 문구 — 원본 "Section 10 함께하세요"(60px 0 120px 0) + "Section 11"(60px 0 60px 0, 배경 rgb(34,49,42)) [확인]
   원본 "divider" 영역은 이미지 중심이라 캡처 확인 전 미구현. */
import { Section } from "@/components/layout/Section";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { closing as c } from "@/content/cheonan";

export function Closing() {
  return (
    <>
      <Section id="together" name="09 Closing · 함께하세요" pad="--pad-together" gap="--gap-together" className="bg-page text-center">
        <Reveal className="px-[var(--inner-x)]">
          <p className="type-card-title font-medium">
            <Lines lines={c.together.title} />
          </p>
          <p className="type-section-title mt-3">
            <Lines lines={c.together.sub} />
          </p>
        </Reveal>
      </Section>
      <Section id="closing" name="09 Closing · 메시지" pad="--pad-closing" gap="--gap-closing" className="bg-closing text-center text-white">
        <Reveal className="px-[var(--inner-x)]">
          <p className="type-closing">
            <Lines lines={c.message} />
          </p>
        </Reveal>
      </Section>
    </>
  );
}
