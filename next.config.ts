import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // 운영 도메인 전환 시 기존 경로 → 대응 경로로 영구 리디렉션을 여기에 추가한다.
  // 모든 주소를 홈으로 보내지 않는다. (명세서 5절)
  async redirects() {
    return [];
  },
};

export default nextConfig;
