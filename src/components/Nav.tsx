import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EMAIL, NAV_LINKS, PHONE } from '../data/site';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open
            ? 'border-b border-hair bg-white/90 backdrop-blur-md'
            : 'border-b border-transparent bg-white/0'
        }`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between px-5 md:h-[76px] md:px-8">
          <a
            href="#home"
            className="text-[18px] font-extrabold leading-none tracking-[-0.02em] text-ink md:text-[19px]"
            aria-label="Soa Studio 홈으로"
          >
            Soa Studio
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="주요 메뉴">
            {NAV_LINKS.filter((link) => link.href !== '#contact').map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14px] font-medium text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#2a2a2a]"
            >
              문의하기
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hair text-ink transition-colors hover:border-ink/40 md:hidden"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[68px] z-40 flex flex-col bg-white px-5 pb-10 pt-4 md:hidden"
        >
          <nav className="flex flex-col" aria-label="모바일 메뉴">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-hair py-5 text-[22px] font-bold tracking-[-0.02em] text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto pt-8 text-[13px] leading-[1.8] text-muted">
            <a href={`mailto:${EMAIL}`} className="block hover:text-ink">
              {EMAIL}
            </a>
            <a href={`tel:${PHONE.replace(/[^0-9]/g, '')}`} className="block hover:text-ink">
              {PHONE}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
