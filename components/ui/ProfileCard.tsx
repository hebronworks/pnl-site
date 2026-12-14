import type { Person } from "@/content/attorneys";
import Image from "next/image";

/**
 * 변호사 프로필 (전문가 영역, 어두운 배경). 가운데 정렬 세로 배치:
 * 소속 제목 → 회색 원형 사진 → 이름 + 직함(한 줄) → 경력
 */
export function ProfileCard({ person }: { person: Person }) {
  return (
    <article aria-labelledby={`${person.id}-name`} className="flex flex-col items-center text-center">
      <h2 className={person.affiliationStyle === "main" ? "type-attorneys-title" : "type-partner-title"}>
        {person.affiliation}
      </h2>

      <div
        className="relative mt-[var(--sp-30)] overflow-hidden rounded-full bg-photo-circle"
        style={{ width: "var(--circle-d)", height: "var(--circle-d)" }}
      >
        {/* 배경이 투명한 원본을 원보다 조금 작게 가운데 놓고, 아래는 원 끝까지 닿게 한다 */}
        {person.portrait.src && (
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: person.portrait.offsetY ?? 0,
              width: `calc(var(--circle-d) * ${person.portrait.zoom ?? 1})`,
              aspectRatio: person.portrait.ratio ?? "3 / 4",
            }}
          >
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${person.portrait.src}`}
              alt={person.portrait.alt}
              fill
              sizes="250px"
              style={{ objectFit: "cover", objectPosition: "50% 0%" }}
            />
          </div>
        )}
      </div>

      <h3 id={`${person.id}-name`} className="mt-[var(--sp-40)] flex items-baseline justify-center gap-[var(--sp-8)]">
        <span className="type-attorney-name whitespace-nowrap">{person.displayName}</span>
        {person.role && <span className="type-attorney-role whitespace-nowrap">{person.role}</span>}
      </h3>

      <ul className="type-career mt-[var(--sp-24)] text-white/90">
        {person.careers.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </article>
  );
}
