import type { CaseItem } from "@/content/cheonan";

/** 사례 카드: 제목(+작은 설명) / 구분선 / 빨간 도장(결과) */
export function CaseCard({ item }: { item: CaseItem }) {
  return (
    <article
      className="flex shrink-0 flex-col rounded-[var(--radius-lg)] border border-card-line bg-white px-[var(--sp-16)] pt-[var(--sp-16)] text-center"
      style={{ width: "var(--ticker-card-w)", height: "var(--ticker-card-h)" }}
    >
      <h3 className="type-case-title flex min-h-[40px] flex-col justify-start">
        {item.title.map((t) => (
          <span key={t} className="block">{t}</span>
        ))}
        {item.note && <span className="type-case-note block">{item.note}</span>}
      </h3>
      <hr className="mx-[var(--sp-4)] mt-[var(--sp-4)] border-0 border-t border-card-line" />
      <div className="flex flex-1 items-center justify-center pb-[var(--sp-30)]">
        <p
          className="type-stamp -rotate-6 whitespace-nowrap rounded-[var(--radius-sm)] border-2 border-stamp px-[var(--sp-8)] py-[2px] text-stamp"
        >
          {item.result}
        </p>
      </div>
    </article>
  );
}
