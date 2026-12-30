import { Mail, MapPin, Phone } from 'lucide-react';
import { EMAIL, MAILTO, PHONE, PHONE_TEL } from '../data/site';

/**
 * PDF 1·2페이지의 연락처 바 오마주 —
 * 레드 원형 아이콘 + 블랙 텍스트, 얇은 세로줄( | ) 구분.
 */
export default function ContactStrip({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-3 text-[13px] text-ink md:gap-x-6 md:text-[14.5px] ${className}`}
    >
      <a href={PHONE_TEL} className="group inline-flex items-center gap-2">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors group-hover:bg-accent-strong">
          <Phone size={13} strokeWidth={2.4} aria-hidden="true" />
        </span>
        <span className="font-medium tracking-[-0.01em]">{PHONE}</span>
      </a>

      <span aria-hidden="true" className="hidden h-4 w-px bg-ink/20 sm:inline-block" />

      <a href={MAILTO} className="group inline-flex items-center gap-2">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors group-hover:bg-accent-strong">
          <Mail size={13} strokeWidth={2.4} aria-hidden="true" />
        </span>
        <span className="font-medium tracking-[-0.01em]">{EMAIL}</span>
      </a>

      <span aria-hidden="true" className="hidden h-4 w-px bg-ink/20 sm:inline-block" />

      <span className="inline-flex items-center gap-2">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white">
          <MapPin size={13} strokeWidth={2.4} aria-hidden="true" />
        </span>
        <span className="font-medium tracking-[-0.01em]">제주 · 전국 원격</span>
      </span>
    </div>
  );
}
