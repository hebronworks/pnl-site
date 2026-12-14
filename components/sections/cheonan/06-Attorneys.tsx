/* 06 Attorneys · 전문가들 (원본 "Section 06") — 배경 rgb(39,56,46), 내부여백 60px 0 60px 0, 요소 간격 100px [확인]
   표시 인원·순서: content/cheonan.ts 의 attorneys.list / 사람별 정보: content/attorneys.ts
   소속 제목 36px(천안)·26px(협력), 이름 40px, 직함 24px Light [확인] */
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProfileCard } from "@/components/ui/ProfileCard";
import { attorneys } from "@/content/cheonan";

export function Attorneys() {
  return (
    <Section id="attorneys" name="06 Attorneys" pad="--pad-attorneys" gap="--gap-attorneys" className="bg-attorneys text-white">
      {attorneys.list.map((person) => (
        <Reveal key={person.id} className="px-[var(--inner-x)]">
          <ProfileCard person={person} />
        </Reveal>
      ))}
    </Section>
  );
}
