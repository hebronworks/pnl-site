import type { Person } from "@/content/attorneys";
import { Media } from "./Media";

/**
 * 변호사 프로필 (전문가 영역, 어두운 배경). 모바일 세로 배치:
 * 소속 제목 → 프로필 사진(원본 비율) → 이름 → 직함 → 경력
 * 간격은 styles/tokens.css 의 --attorney-* 변수에서 조정.
 */
export function ProfileCard({ person }: { person: Person }) {
  return (
    <article aria-labelledby={`${person.id}-name`} className="text-center">
      <h2 className={person.affiliationStyle === "main" ? "type-attorneys-title" : "type-partner-title"}>
        {person.affiliation}
      </h2>

      <div
        className="mx-auto border-b border-white/15"
        style={{ width: "min(100%, var(--attorney-photo-w))", marginTop: "var(--attorney-title-to-photo)" }}
      >
        <Media image={person.portrait} ratio="3 / 4" tone="dark" />
      </div>

      <div style={{ marginTop: "var(--attorney-photo-to-name)" }}>
        <h3 id={`${person.id}-name`} className="type-attorney-name">
          {person.displayName}
        </h3>
        {person.role && (
          <p className="type-attorney-role" style={{ marginTop: "var(--attorney-name-to-role)" }}>
            {person.role}
          </p>
        )}
        <ul className="type-career space-y-0.5 text-white/75" style={{ marginTop: "var(--attorney-role-to-careers)" }}>
          {person.careers.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
