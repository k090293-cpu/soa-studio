import { EMAIL, NAV_LINKS } from '../data/site';
import Asterisk from './Asterisk';

export default function Footer() {
  return (
    <footer className="border-t border-hair bg-base">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="inline-flex items-center gap-2 text-[13px] text-muted">
          <Asterisk spokes={8} className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span>
            © 2026 Soa Studio · 소아디자이너 ·{' '}
            <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-accent">
              {EMAIL}
            </a>
          </span>
        </div>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted" aria-label="하단 메뉴">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-accent">
              {link.label}
            </a>
          ))}
          <a href="#home" className="transition-colors hover:text-accent">
            맨 위로 ↑
          </a>
        </nav>
      </div>
    </footer>
  );
}
