import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans-kr"; // Noto Sans KR (OFL) — 자체 호스팅
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.defaultTitle,
  description: site.defaultDescription,
  // 미리보기 주소가 검색 엔진에 노출되어 기존 사이트와 중복되지 않게 한다
  ...(process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? { robots: { index: false, follow: false } } : {}),
  // TODO(운영자 확인): 대표 주소(metadataBase)와 기존 공유 이미지 지정
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#e8e8e6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
