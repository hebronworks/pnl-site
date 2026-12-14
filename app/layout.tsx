import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans-kr"; // Noto Sans KR (OFL) — 자체 호스팅
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.defaultTitle,
  description: site.defaultDescription,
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
