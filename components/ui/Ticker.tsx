import type { CaseItem } from "@/content/cheonan";
import { CaseCard } from "./CaseCard";

/**
 * 오른쪽 → 왼쪽으로 계속 흐르는 카드 줄 (CSS 애니메이션, 자바스크립트 없음)
 * - 카드 묶음을 2벌 이어 붙이고 -50% 이동 → 끊김 없이 반복
 * - 카드가 적으면 화면 폭(최대 500px)을 넘을 때까지 묶음 안에서 반복
 * - 마우스를 올리거나 키보드로 들어오면 멈춤, '동작 줄이기' 설정이면 멈춘 채 옆으로 넘겨 보기
 */
const CARD_W = 218; // tokens.css --ticker-card-w 와 같게
const GAP = 10; //     tokens.css --ticker-gap 과 같게
const MIN_GROUP_W = 600; // 500px 화면 + 여유

export function Ticker({ items, speed = 40, label }: { items: CaseItem[]; speed?: number; label: string }) {
  if (!items.length) return null;
  const repeat = Math.max(1, Math.ceil(MIN_GROUP_W / (items.length * (CARD_W + GAP))));
  const group = Array.from({ length: repeat }, (_, r) => items.map((it) => ({ ...it, key: `${r}-${it.id}` }))).flat();
  const duration = (group.length * (CARD_W + GAP)) / speed;

  const Group = ({ hidden }: { hidden?: boolean }) => (
    <ul
      className="flex shrink-0 gap-[var(--ticker-gap)] pr-[var(--ticker-gap)]"
      aria-hidden={hidden ? "true" : undefined}
    >
      {group.map((it, i) => (
        // 반복된 카드는 화면 낭독기에 한 번만 읽히도록 숨김
        <li key={it.key} aria-hidden={!hidden && i >= items.length ? "true" : undefined}>
          <CaseCard item={it} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="ticker overflow-hidden" role="region" aria-label={label} tabIndex={0}
      style={{ paddingBlock: "var(--ticker-pad-y)" }}>
      <div className="ticker-track" style={{ ["--ticker-duration" as string]: `${duration}s` }}>
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
