/* 10 Footer · 푸터 (원본 "Section 12") — 배경 rgb(34,49,42), 내부여백 50px 30px 50px 40px, 요소 간격 25px,
   구분선 rgb(58,74,67), 보조색 rgb(200,200,200), 상호 17px Bold, 일반 14px [확인]
   문구는 content/site.ts 에서 수정 */
import { site } from "@/content/site";

export function Footer() {
  const { links, contact } = site;
  return (
    <footer
      id="footer"
      data-section="10 Footer"
      className="flex flex-col border-t border-footer-line bg-closing text-footer-sub"
      style={{ padding: "var(--pad-footer)", gap: "var(--gap-footer)" }}
    >
      <div>
        <p className="type-footer-name text-white">{site.firmName}</p>
        <address className="type-footer-text mt-2 not-italic">
          {site.businessInfo.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </address>
      </div>

      <p className="type-footer-text">
        <a href={links.privacy.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {links.privacy.label}
        </a>
        {" | "}
        {links.disclaimer.href ? (
          <a href={links.disclaimer.href} className="underline underline-offset-2">{links.disclaimer.label}</a>
        ) : (
          <span>{links.disclaimer.label}</span>
        )}
      </p>

      <p className="type-footer-text">{site.copyright}</p>

      <div className="border-t border-footer-line pt-[25px]">
        <p className="type-footer-name text-white">{contact.title}</p>
        <p className="type-footer-text mt-2">{contact.hours}</p>
        <p className="type-footer-text">
          {contact.emailLabel}{" "}
          <a href={`mailto:${contact.email}`} className="underline underline-offset-2">{contact.email}</a>
        </p>
      </div>
    </footer>
  );
}
