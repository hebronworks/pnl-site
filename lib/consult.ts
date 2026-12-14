// 클라이언트·서버 공통 검증 규칙. 오류 문구는 content/cheonan.ts 의 form.validation 에서 수정한다.
import { form } from "@/content/cheonan";

export type ConsultInput = {
  name: string;
  phone: string;
  message: string;
  agree: boolean;
};

export type FieldErrors = Partial<Record<keyof ConsultInput, string>>;

export const LIMITS = { name: 30, phone: 20, message: 2000 };

export function normalizePhone(v: string) {
  return v.replace(/[^\d]/g, "");
}

export function validate(input: ConsultInput): FieldErrors {
  const m = form.validation;
  const e: FieldErrors = {};
  const name = input.name.trim();
  if (!name) e.name = m.nameRequired;
  else if (name.length > LIMITS.name) e.name = m.nameTooLong;

  const digits = normalizePhone(input.phone);
  if (!digits) e.phone = m.phoneRequired;
  else if (digits.length < 9 || digits.length > 11 || !digits.startsWith("0")) e.phone = m.phoneInvalid;

  if (input.message.length > LIMITS.message) e.message = m.messageTooLong;
  if (!input.agree) e.agree = m.agreeRequired;
  return e;
}
