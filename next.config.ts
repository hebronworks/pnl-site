import type { NextConfig } from "next";

/*
  GITHUB_PAGES=true 로 빌드하면 GitHub Pages 미리보기용 정적 사이트(out/)를 만든다.
  - 주소가 https://hebronworks.github.io/pnl-site/ 아래라서 basePath 를 붙인다.
  - 정적 사이트에는 서버가 없으므로 상담 API·이미지 최적화·리디렉션은 쓰지 않는다.
  평소 개발(npm run dev)과 운영 배포에는 영향이 없다.
*/
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        // 운영 도메인 전환 시 기존 경로 → 대응 경로로 영구 리디렉션을 여기에 추가한다.
        // 모든 주소를 홈으로 보내지 않는다. (명세서 5절)
        async redirects() {
          return [];
        },
      }),
};

export default nextConfig;
