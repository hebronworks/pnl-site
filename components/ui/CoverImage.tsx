import Image from "next/image";
import type { ImageAsset } from "@/content/types";

/**
 * 부모 틀을 꽉 채우는 사진 (부모에 position:relative + 크기가 있어야 함).
 * 콘텐츠의 focus(크롭 기준점), zoom(확대 배율), zoomOrigin(확대 기준점)을 반영한다.
 * src 가 없으면 '원본 자료 필요' 자리표시. 임의 사진을 넣지 않는다.
 */
export function CoverImage({
  image,
  sizes = "(max-width: 500px) 100vw, 500px",
  priority = false,
  tone = "light",
}: {
  image: ImageAsset;
  sizes?: string;
  priority?: boolean;
  tone?: "light" | "dark";
}) {
  if (!image.src) {
    return (
      <div
        role="img"
        aria-label={`${image.alt} (원본 자료 필요)`}
        className={`absolute inset-0 flex items-center justify-center border border-dashed p-3 text-center text-xs ${
          tone === "dark" ? "border-white/30 text-white/60" : "border-black/20 text-sub"
        }`}
      >
        {image.alt}
        <br />
        원본 자료 필요
      </div>
    );
  }
  return (
    <Image
      // 하위 경로(GitHub Pages 미리보기)에 배포할 때는 경로 앞에 basePath 를 붙인다
      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${image.src}`}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      style={{
        objectFit: "cover",
        objectPosition: image.focus ?? "50% 50%",
        transform: image.zoom && image.zoom !== 1 ? `scale(${image.zoom})` : undefined,
        transformOrigin: image.zoomOrigin ?? "50% 50%",
      }}
    />
  );
}
