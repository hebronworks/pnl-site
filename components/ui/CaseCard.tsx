import type { ImageAsset } from "@/content/types";
import { Media } from "./Media";

/** 사건 사례 카드. 원본 카드 형태 미확인 — 이미지 + 선택적 설명 */
export function CaseCard({ image, caption }: { image: ImageAsset; caption?: string }) {
  return (
    <figure className="m-0">
      <Media image={image} ratio="3 / 4" />
      {caption && <figcaption className="type-body mt-2 text-sub">{caption}</figcaption>}
    </figure>
  );
}
