import { Check, Copy, Mail, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EMAIL, MAILTO, PHONE, PHONE_TEL, TOTAL_CAREER } from '../data/site';
import Asterisk from './Asterisk';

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

type CopyKind = 'email' | 'phone' | null;

export default function Contact() {
  const [copied, setCopied] = useState<CopyKind>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleCopy = async (kind: Exclude<CopyKind, null>, value: string) => {
    const ok = await copyText(value);
    if (!ok) return;
    setCopied(kind);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(null), 1800);
  };

  return (
    <section id="contact" className="border-t border-hair bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <Asterisk spokes={7} className="h-7 w-7 shrink-0 text-accent md:h-9 md:w-9" />
              <h2 className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-none tracking-[-0.02em] text-ink">
                Contact.
              </h2>
              <span className="pb-0.5 text-[13.5px] font-semibold text-subtle md:text-[15px]">
                문의하기
              </span>
            </div>
            <p className="mt-6 break-keep text-[clamp(1.35rem,2.6vw,2rem)] font-extrabold leading-[1.3] tracking-[-0.03em] text-ink">
              작업 의뢰는 편하게 연락 주세요
            </p>
            <p className="mt-4 max-w-[520px] break-keep text-[15px] leading-[1.75] text-muted md:text-[16px]">
              메일이나 전화로 작업 내용과 일정, 참고 자료를 알려 주시면 확인하는 대로 빠르게
              답장드립니다.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-ink/80 pt-6 text-[14px] sm:grid-cols-3">
              <div>
                <dt className="text-[12px] text-subtle">이름</dt>
                <dd className="mt-1 font-semibold text-ink">김소아</dd>
              </div>
              <div>
                <dt className="text-[12px] text-subtle">경력</dt>
                <dd className="mt-1 font-semibold text-ink">{TOTAL_CAREER}차 디자이너</dd>
              </div>
              <div>
                <dt className="text-[12px] text-subtle">작업 지역</dt>
                <dd className="mt-1 break-keep font-semibold text-ink">
                  제주 기반 · 전국 원격 작업 가능
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-hair bg-white p-6 md:p-8">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[12px] text-subtle">이메일</div>
                    <a
                      href={MAILTO}
                      className="mt-1 block break-all text-[17px] font-bold tracking-[-0.01em] text-ink hover:text-accent md:text-[19px]"
                    >
                      {EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', EMAIL)}
                    aria-live="polite"
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                      copied === 'email'
                        ? 'border-accent bg-accent text-white'
                        : 'border-hair text-muted hover:border-accent hover:text-accent'
                    }`}
                  >
                    {copied === 'email' ? <Check size={13} /> : <Copy size={13} />}
                    {copied === 'email' ? '복사됨' : '복사'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hair pt-5">
                  <div className="min-w-0">
                    <div className="text-[12px] text-subtle">전화</div>
                    <a
                      href={PHONE_TEL}
                      className="mt-1 block text-[17px] font-bold tracking-[-0.01em] text-ink hover:text-accent md:text-[19px]"
                    >
                      {PHONE}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PHONE)}
                    aria-live="polite"
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                      copied === 'phone'
                        ? 'border-accent bg-accent text-white'
                        : 'border-hair text-muted hover:border-accent hover:text-accent'
                    }`}
                  >
                    {copied === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                    {copied === 'phone' ? '복사됨' : '복사'}
                  </button>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={MAILTO}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-accent-strong"
                >
                  <Mail size={16} aria-hidden="true" />
                  메일 보내기
                </a>
                <a
                  href={PHONE_TEL}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink bg-white px-5 py-3.5 text-[14px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <Phone size={16} aria-hidden="true" />
                  전화 걸기
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
