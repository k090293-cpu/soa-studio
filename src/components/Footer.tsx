import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EMAIL, MAILTO, NAV_LINKS, OLD_PORTFOLIO_URL } from '../data/site';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 아래 fallback 시도
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleCopy = async () => {
    const ok = await copyText(EMAIL);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#08080A]">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="font-mono text-[10px] tracking-[0.24em] text-white/40">CONTACT (연락처)</div>
            <h2 className="mt-5 max-w-[720px] break-keep text-[clamp(2rem,4.4vw,3.9rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-ink">
              함께{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em]">stop</span> 할
              장면을 만들어 볼까요?
            </h2>
          </div>

          <div className="w-full lg:col-span-5 lg:justify-self-end">
            <div className="font-mono text-[10px] tracking-[0.24em] text-white/40">EMAIL (이메일)</div>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={MAILTO}
                className="break-all font-display text-[clamp(1.35rem,2.4vw,1.85rem)] font-extrabold tracking-[-0.03em] text-ink transition-colors hover:text-white"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11.5px] font-medium transition-colors ${
                  copied
                    ? 'border-white bg-white text-black'
                    : 'border-white/15 text-white/70 hover:border-white/40 hover:bg-white hover:text-black'
                }`}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? '복사됨' : '복사'}
              </button>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href={MAILTO}
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F2] px-5 py-3 text-[12.5px] font-semibold text-[#0A0A0C] transition-colors hover:bg-white"
              >
                문의하기
              </a>
              <a
                href={OLD_PORTFOLIO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-3 text-[12.5px] font-medium text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                기존 포트폴리오 <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="font-mono text-[10px] tracking-[0.16em] text-white/40">
            © 2026 Kim Soa · SOA STUDIO
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.16em] text-white/45">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label} ({link.ko})
              </a>
            ))}
            <a
              href={OLD_PORTFOLIO_URL}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              soa-eight.vercel.app ↗
            </a>
            <a href="#home" className="transition-colors hover:text-white">
              BACK TO TOP (맨 위로) ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
