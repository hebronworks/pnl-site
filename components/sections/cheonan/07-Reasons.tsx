/* 07 Reasons · 선택 이유 (원본 "Section 07 이유") — 내부여백 100px 20px 60px 20px, 요소 간격 30px, 번호 24px Bold [확인] */
import { Section } from "@/components/layout/Section";
import { Lines } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { reasons as c } from "@/content/cheonan";

export function Reasons() {
  return (
    <Section id="reasons" name="07 Reasons" pad="--pad-reasons" gap="--gap-reasons" labelledBy="reasons-title">
      <Reveal>
        <h2 id="reasons-title" className="type-section-title">
          <Lines lines={c.title} />
        </h2>
      </Reveal>
      <ol className="flex flex-col gap-4">
        {c.items.map((r) => (
          <Reveal key={r.id} as="li" className="rounded-xl border border-line p-5">
            <span className="type-reason-no block">{r.no}</span>
            <h3 className="type-card-title mt-2">{r.title}</h3>
            <p className="type-body mt-2 text-sub">{r.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
