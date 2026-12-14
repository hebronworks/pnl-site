/* 10 Footer · 푸터 (원본 "Section 12") — 배경 rgb(34,49,42), 내부여백 50px 30px 50px 40px, 요소 간격 25px [확인]
   문구는 content/site.ts 에서 수정 */
import Image from "next/image";
import { site } from "@/content/site";

export function Footer() {
  const { links, contact } = site;
  return (
    <footer
      id="footer"
      data-section="10 Footer"
      className="flex flex-col bg-closing text-footer-sub"
      style={{ padding: "var(--pad-footer)", gap: "var(--gap-footer)" }}
    >
      <div>
        <p className="type-footer-name flex items-center gap-[var(--sp-10)] text-white">
          {site.logo.src ? (
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${site.logo.src}`} alt={site.logo.alt} width={40} height={20} className="h-5 w-auto" />
          ) : (
            <span aria-hidden="true">{site.logoText}</span>
          )}
          {site.firmName}
        </p>
        <address className="type-footer-text mt-[var(--sp-8)] not-italic">
          {site.businessInfo.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </address>
        <p className="type-footer-text">
          <a href={links.privacy.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            {links.privacy.label}
          </a>
          {" | "}
          {links.disclaimer.href ? (
            <a href={links.disclaimer.href} className="underline underline-offset-2">{links.disclaimer.label}</a>
          ) : (
            <span className="underline underline-offset-2">{links.disclaimer.label}</span>
          )}
        </p>
        <p className="type-footer-text">{site.copyright}</p>
      </div>

      <div>
        <p className="type-footer-heading text-white">{contact.title}</p>
        <p className="type-footer-text mt-[var(--sp-12)]">{contact.hours}</p>
        <p className="type-footer-text">
          {contact.emailLabel}{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </div>
    </footer>
  );
}
