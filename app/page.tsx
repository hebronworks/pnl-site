import Link from "next/link";
import { routes } from "@/content/routes";

/*
  "/" 는 이번 범위가 아니다. 기존 사이트의 "/"를 임의로 재구성하지 않고,
  개발 중 참고용으로 경로 목록만 보여준다. 운영자 승인 전 배포 금지.
*/
export const metadata = { robots: { index: false, follow: false } };

export default function Home() {
  return (
    <main className="app-column min-h-dvh bg-page px-6 py-12">
      <h1 className="text-xl font-bold">개발용 경로 목록</h1>
      <p className="mt-2 text-sm text-sub">
        현재 구현 범위는 /cheonan 하나입니다. 나머지는 운영자 승인 후 같은 틀로 확장합니다.
      </p>
      <ul className="mt-6 divide-y divide-line border-y border-line text-sm">
        {routes.map((r) => (
          <li key={r.path} className="flex items-center justify-between py-3">
            {r.implemented ? (
              <Link href={r.path} className="font-semibold text-topbar underline">
                {r.path}
              </Link>
            ) : (
              <span>{r.path}</span>
            )}
            <span className="text-sub">{r.note}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
