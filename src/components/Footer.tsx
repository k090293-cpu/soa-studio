import { EMAIL, NAV_LINKS } from '../data/site';

export default function Footer() {
  return (
    <footer className="border-t border-hair bg-base">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="text-[13px] text-muted">
          © 2026 Soa Studio · 김소아 ·{' '}
          <a href={`mailto:${EMAIL}`} className="hover:text-ink">
            {EMAIL}
          </a>
        </div>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted" aria-label="하단 메뉴">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
          <a href="#home" className="transition-colors hover:text-ink">
            맨 위로 ↑
          </a>
        </nav>
      </div>
    </footer>
  );
}
