import Image from "next/image";
import type { ImageAsset } from "@/content/types";

/**
 * 콘텐츠 이미지. 비율은 화면(섹션) 쪽에서, 경로·대체 텍스트·크롭 기준점은 콘텐츠에서 정한다.
 * src 가 없으면 '원본 자료 필요' 자리표시를 보여준다 (임의 사진 금지).
 */
export function Media({
  image,
  ratio,
  className = "",
  tone = "light",
  priority = false,
}: {
  image: ImageAsset;
  /** 기본 비율. image.ratio 가 있으면 그 값이 우선 */
  ratio: string;
  className?: string;
  tone?: "light" | "dark";
  priority?: boolean;
}) {
  // 콘텐츠에 원본 비율(image.ratio)이 있으면 그것을 우선 → 원본 크롭 유지
  ratio = image.ratio ?? ratio;
  if (!image.src) {
    const toneCls =
      tone === "dark" ? "border-white/25 bg-white/5 text-white/60" : "border-black/15 bg-black/[0.03] text-sub";
    return (
      <div
        role="img"
        aria-label={`${image.alt} (원본 자료 필요)`}
        style={{ aspectRatio: ratio }}
        className={`flex w-full items-center justify-center border border-dashed p-3 text-center text-xs leading-relaxed ${toneCls} ${className}`}
      >
        <span>
          {image.alt}
          <br />
          원본 자료 필요
        </span>
      </div>
    );
  }
  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        // GitHub Pages 미리보기처럼 하위 경로에 배포할 때는 경로 앞에 basePath 를 붙인다
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${image.src}`}
        alt={image.alt}
        fill
        sizes="(max-width: 500px) 100vw, 500px"
        priority={priority}
        style={{ objectFit: "cover", objectPosition: image.focus ?? "50% 50%" }}
      />
    </div>
  );
}
