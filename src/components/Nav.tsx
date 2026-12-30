import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MAILTO, NAV_LINKS } from '../data/site';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || open
            ? 'border-white/10 bg-[#0A0A0C]/82 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-5 md:h-[86px] md:px-10">
          <a href="#home" className="group flex items-center gap-2.5" aria-label="SOA STUDIO 홈으로">
            <span className="font-display text-[17px] font-extrabold leading-none tracking-[-0.03em] text-ink md:text-[19px]">
              SOA STUDIO
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.2em] text-white/40">
              <span className="inline-block h-[5px] w-[5px] rounded-full bg-accent" />
              <span className="hidden sm:inline">JEJU</span>
            </span>
          </a>

          <nav className="hidden items-center gap-3 md:flex lg:gap-5 xl:gap-8" aria-label="주요 메뉴">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-[11px] font-semibold tracking-[0.08em] text-white/65 transition-colors hover:text-white lg:text-[11.5px] lg:tracking-[0.1em] xl:text-[12px] xl:tracking-[0.16em]"
              >
                {link.label}{' '}
                <span className="font-medium tracking-[-0.01em] text-white/40">({link.ko})</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={MAILTO}
              className="inline-flex items-center justify-center rounded-full bg-[#F5F5F2] px-4 py-2 text-[12px] font-semibold text-[#0A0A0C] transition-colors hover:bg-white sm:px-5 sm:py-2.5 sm:text-[12.5px]"
            >
              문의하기
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:border-white/40 hover:text-white md:hidden"
              aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col bg-[#0A0A0C]/97 px-5 pb-8 pt-6 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col" aria-label="모바일 메뉴">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-5 text-[22px] font-bold tracking-[-0.02em] text-ink"
              >
                <span>
                  {link.label}{' '}
                  <span className="text-[15px] font-semibold tracking-[-0.01em] text-white/45">
                    ({link.ko})
                  </span>
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-white/35">
                  ( {String(index + 1).padStart(2, '0')} )
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <a
              href={MAILTO}
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#F5F5F2] px-6 py-4 text-[14px] font-semibold text-[#0A0A0C]"
            >
              문의하기
            </a>
            <p className="text-center font-mono text-[10px] tracking-[0.18em] text-white/35">
              cuvely_@naver.com · JEJU, KR
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
