import { NextResponse } from "next/server";
import { validate, normalizePhone, type ConsultInput } from "@/lib/consult";

/*
  상담 접수 API.
  - 수신처(CONSULT_WEBHOOK_URL)는 서버 환경 변수로만 관리한다. 운영자 확인 전에는 비워 둔다.
  - 수신처가 없으면 503 not_configured → 화면은 '미연결' 안내만 하고 성공 화면을 띄우지 않는다.
  - 수신처가 2xx 로 응답한 경우에만 ok:true 를 돌려준다.
  - 이름·연락처·내용은 로그·URL·분석 이벤트에 남기지 않는다.
  - IP 는 아래 속도 제한 계산에만 메모리에서 쓰고 저장·전달하지 않는다
    (기존 IP 수집 코드의 이전 여부는 목적·동의·보관 정책 확인 후 결정).
*/

export const runtime = "nodejs";

// 간단한 메모리 기반 속도 제한. 서버리스 인스턴스 간 공유되지 않으므로
// 운영 전 Upstash 등 공유 저장소나 Vercel Firewall 규칙으로 교체를 권장한다.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
// 중복 제출 방지: 같은 연락처+내용 해시를 짧은 시간 동안 기억
const recent = new Map<string, number>();
const DUP_MS = 2 * 60 * 1000;

function rateLimited(key: string) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(key, list);
  return list.length > MAX_PER_WINDOW;
}

async function fingerprint(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Buffer.from(buf).toString("hex");
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // 허니팟: 사람에게 보이지 않는 필드가 채워졌으면 조용히 거절
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: false, error: "rejected" }, { status: 400 });
  }
  // 너무 빠른 제출(봇) 차단: 폼 렌더 후 2초 미만
  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 2000) {
    return NextResponse.json({ ok: false, error: "too_fast" }, { status: 400 });
  }

  const input: ConsultInput = {
    name: String(body.name ?? ""),
    phone: String(body.phone ?? ""),
    message: String(body.message ?? ""),
    agree: body.agree === true,
  };
  const errors = validate(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "invalid", fields: errors }, { status: 422 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const fp = await fingerprint(normalizePhone(input.phone) + "|" + input.message.trim());
  const last = recent.get(fp);
  if (last && Date.now() - last < DUP_MS) {
    return NextResponse.json({ ok: false, error: "duplicate" }, { status: 409 });
  }

  const url = process.env.CONSULT_WEBHOOK_URL;
  if (!url) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.CONSULT_WEBHOOK_SECRET
          ? { authorization: `Bearer ${process.env.CONSULT_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify({
        source: "/cheonan",
        name: input.name.trim(),
        phone: normalizePhone(input.phone),
        message: input.message.trim(),
        agreedPrivacy: true,
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("consult: upstream status", res.status); // 개인정보 미기록
      return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
    }
  } catch {
    console.error("consult: upstream unreachable");
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  recent.set(fp, Date.now());
  return NextResponse.json({ ok: true });
}
