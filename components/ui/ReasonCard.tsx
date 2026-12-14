/** 선택 이유 카드: 왼쪽 어두운 번호 띠 + 제목 + 본문 */
export function ReasonCard({ no, title, body }: { no: string; title: string; body: string }) {
  return (
    <article className="flex overflow-hidden rounded-[var(--radius-lg)] border border-outline bg-white">
      <div
        className="type-reason-no flex shrink-0 items-center justify-center bg-closing text-white"
        style={{ width: "var(--reason-strip-w)" }}
        aria-hidden="true"
      >
        {no}
      </div>
      <div className="min-w-0 px-[var(--sp-20)] py-[var(--sp-20)]">
        <h3 className="type-reason-title">
          <span className="sr-only">{no}. </span>
          {title}
        </h3>
        <p className="type-body mt-[var(--sp-8)] text-sub">{body}</p>
      </div>
    </article>
  );
}
