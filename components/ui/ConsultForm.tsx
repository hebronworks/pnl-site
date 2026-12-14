"use client";

import { useEffect, useId, useRef, useState } from "react";
import { validate, LIMITS, type ConsultInput, type FieldErrors } from "@/lib/consult";
import { form as copy } from "@/content/cheonan";
import { site } from "@/content/site";
import { Lines } from "./Lines";

type Status = "idle" | "sending" | "success" | "error";

/**
 * 상단(04)·하단(08)에서 함께 쓰는 공통 상담 폼.
 * 문구는 content/cheonan.ts 의 form 에서 바꾼다. 인스턴스마다 useId 로 입력 id 가 겹치지 않는다.
 */
export function ConsultForm({ tone = "light" }: { tone?: "dark" | "light" }) {
  const uid = useId();
  const [values, setValues] = useState<ConsultInput>({ name: "", phone: "", message: "", agree: false });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = <K extends keyof ConsultInput>(k: K, v: ConsultInput[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (status === "sending") return; // 중복 클릭 방지
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    // GitHub Pages 같은 정적 미리보기에는 접수 서버가 없다 → 전송하지 않고 미연결 안내
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1") {
      setErrorMsg(copy.errors.not_configured);
      setStatus("error");
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/consult", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok === true) {
        setStatus("success");
        setValues({ name: "", phone: "", message: "", agree: false });
        // TODO(운영자 확인): 기존 제출 후 이동 주소(/submit 등)와 전환 이벤트 연결 여부
      } else {
        if (data.fields) setErrors(data.fields);
        setErrorMsg(copy.errors[data.error] ?? copy.errors.fallback);
        setStatus("error");
      }
    } catch {
      setErrorMsg(copy.errors.network);
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const dark = tone === "dark";
  const inputCls = `w-full rounded-lg border px-4 py-3.5 text-[16px] tracking-[-0.03em] outline-none transition focus:ring-2 ${
    dark
      ? "border-white/20 bg-white/[0.06] text-white placeholder:text-white/45 focus:border-white/60 focus:ring-white/20"
      : "border-line bg-white text-ink placeholder:text-black/35 focus:border-topbar focus:ring-topbar/15"
  }`;
  const ec = `mt-1.5 text-[13px] ${dark ? "text-[#ff9b9b]" : "text-[#c62828]"}`;
  const f = copy.fields;

  if (status === "success") {
    return (
      <p
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className={`rounded-lg p-6 text-center text-[15px] leading-relaxed ${dark ? "bg-white/10 text-white" : "bg-black/[0.04] text-ink"}`}
      >
        <Lines lines={copy.success} />
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-busy={status === "sending"}>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          website
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor={`${uid}-name`} className="sr-only">{f.name.label}</label>
        <input
          id={`${uid}-name`} name="name" autoComplete="name" placeholder={f.name.placeholder}
          maxLength={LIMITS.name} value={values.name} onChange={(e) => set("name", e.target.value)}
          aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-err` : undefined}
          className={inputCls}
        />
        {errors.name && <p id={`${uid}-name-err`} className={ec}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-phone`} className="sr-only">{f.phone.label}</label>
        <input
          id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel"
          placeholder={f.phone.placeholder} maxLength={LIMITS.phone} value={values.phone}
          onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? `${uid}-phone-err` : undefined} className={inputCls}
        />
        {errors.phone && <p id={`${uid}-phone-err`} className={ec}>{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className="sr-only">{f.message.label}</label>
        <textarea
          id={`${uid}-message`} name="message" rows={4} placeholder={f.message.placeholder}
          maxLength={LIMITS.message} value={values.message} onChange={(e) => set("message", e.target.value)}
          aria-invalid={!!errors.message} className={`${inputCls} resize-none`}
        />
        {errors.message && <p className={ec}>{errors.message}</p>}
      </div>

      <div>
        <div className={`flex items-center justify-between gap-3 text-[14px] tracking-[-0.03em] ${dark ? "text-white/85" : "text-sub"}`}>
          <label htmlFor={`${uid}-agree`} className="flex min-h-11 cursor-pointer items-center gap-2.5">
            <input
              id={`${uid}-agree`} type="checkbox" checked={values.agree}
              onChange={(e) => set("agree", e.target.checked)} aria-invalid={!!errors.agree}
              className="h-5 w-5 shrink-0 accent-[var(--c-button)]"
            />
            {copy.agree.label}
          </label>
          <a
            href={site.links.privacy.href} target="_blank" rel="noopener noreferrer"
            className="min-h-11 shrink-0 content-center underline underline-offset-2"
          >
            {copy.agree.detailLabel}
          </a>
        </div>
        {errors.agree && <p className={ec}>{errors.agree}</p>}
      </div>

      <button
        type="submit" disabled={status === "sending"}
        className="flex h-14 w-full items-center justify-center rounded-lg bg-button text-[16px] font-bold tracking-[-0.03em] text-button-text transition disabled:opacity-60"
      >
        {status === "sending" ? copy.submit.sending : copy.submit.idle}
      </button>

      <p
        ref={statusRef} tabIndex={-1} role="alert"
        className={`text-[14px] leading-relaxed ${status === "error" ? "" : "sr-only"} ${dark ? "text-[#ffb4b4]" : "text-[#c62828]"}`}
      >
        {status === "error" ? errorMsg : ""}
      </p>
    </form>
  );
}
