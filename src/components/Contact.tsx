import { Check, Copy, Mail, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EMAIL, MAILTO, PHONE, PHONE_TEL, TOTAL_CAREER } from '../data/site';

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
            <p className="text-[13px] font-semibold text-accent md:text-[14px]">문의하기</p>
            <h2 className="mt-2 break-keep text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.2] tracking-[-0.035em] text-ink">
              작업 의뢰는 편하게 연락 주세요
            </h2>
            <p className="mt-4 max-w-[520px] break-keep text-[15px] leading-[1.75] text-muted md:text-[16px]">
              메일이나 전화로 작업 내용과 일정, 참고 자료를 알려 주시면 확인하는 대로 빠르게
              답장드립니다.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-hair pt-6 text-[14px] sm:grid-cols-3">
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
                        ? 'border-ink bg-ink text-white'
                        : 'border-hair text-muted hover:border-ink/40 hover:text-ink'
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
                        ? 'border-ink bg-ink text-white'
                        : 'border-hair text-muted hover:border-ink/40 hover:text-ink'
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
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2a2a2a]"
                >
                  <Mail size={16} />
                  메일 보내기
                </a>
                <a
                  href={PHONE_TEL}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-hair bg-white px-5 py-3.5 text-[14px] font-semibold text-ink transition-colors hover:border-ink/40"
                >
                  <Phone size={16} />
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
