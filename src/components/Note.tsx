import { ArrowLeft, Check, Copy, Mail, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EMAIL, MAILTO } from '../data/site';
import Asterisk from './Asterisk';

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

const NOTE_TYPES = ['상세페이지 · 웹', '배너 · 마케팅', '숏폼 · AI 영상', '기타'] as const;

type Status = 'idle' | 'sending' | 'success' | 'error';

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

const fieldClass =
  'mt-2 w-full rounded-xl border border-hair bg-white px-4 py-3 text-[15px] leading-[1.6] text-ink placeholder:text-subtle transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15';

const labelClass = 'block text-[13px] font-semibold tracking-[-0.01em] text-ink';

export default function Note({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [type, setType] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorDetail, setErrorDetail] = useState('');
  const [needsActivation, setNeedsActivation] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleCopyEmail = async () => {
    const ok = await copyText(EMAIL);
    if (!ok) return;
    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const fallbackHref = `${MAILTO}&body=${encodeURIComponent(
    `이름/업체명: ${name}\n회신 연락처: ${contact}\n문의 종류: ${type || '기타'}\n\n${message}`,
  )}`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    if (!name.trim() || !contact.trim() || !message.trim()) {
      setStatus('error');
      setErrorDetail('필수 항목을 모두 적어 주세요.');
      return;
    }

    setStatus('sending');
    setErrorDetail('');
    setNeedsActivation(false);

    try {
      // multipart/form-data(FormData)로 보내 preflight(OPTIONS) 없이 전송합니다.
      const formData = new FormData();
      formData.append('이름 / 업체명', name.trim());
      formData.append('회신 연락처', contact.trim());
      formData.append('문의 종류', type || '기타');
      formData.append('쪽지 내용', message.trim());
      formData.append(
        '_subject',
        `[Soa Studio] 새 쪽지 — ${name.trim()}${type ? ` / ${type}` : ''} [${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}]`,
      );
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('_honey', honey);

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });

      const raw = await response.text().catch(() => '');
      let data: { success?: string | boolean; message?: string } | null = null;
      try {
        data = raw ? (JSON.parse(raw) as { success?: string | boolean; message?: string }) : null;
      } catch {
        data = null;
      }

      if (response.ok && data && String(data.success) === 'true') {
        setStatus('success');
        setName('');
        setContact('');
        setType('');
        setMessage('');
        return;
      }

      const serverMessage = data?.message ? String(data.message) : '';
      if (/activation|activat/i.test(serverMessage)) {
        setNeedsActivation(true);
        setErrorDetail('');
        setStatus('error');
        return;
      }
      setErrorDetail(serverMessage || `서버 응답 오류 (${response.status})`);
      setStatus('error');
    } catch {
      setErrorDetail('네트워크 연결을 확인한 뒤 다시 시도해 주세요.');
      setStatus('error');
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setErrorDetail('');
    setNeedsActivation(false);
  };

  return (
    <div className="min-h-screen bg-base text-ink">
      <header className="border-b border-hair bg-white">
        <div className="mx-auto flex h-[68px] w-full max-w-3xl items-center justify-between px-5 md:h-[76px] md:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-muted transition-colors hover:text-accent md:text-[14px]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            포트폴리오로 돌아가기
          </button>
          <span className="inline-flex items-center gap-2 font-display text-[18px] font-semibold tracking-[-0.01em] text-ink md:text-[20px]">
            <Asterisk spokes={8} className="h-[16px] w-[16px] text-accent" />
            Soa Studio
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <div className="flex items-center gap-3">
          <Asterisk spokes={7} className="h-7 w-7 shrink-0 text-accent md:h-9 md:w-9" />
          <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-none tracking-[-0.02em] text-ink">
            Note.
          </h1>
          <span className="pb-0.5 text-[13.5px] font-semibold text-subtle md:text-[15px]">
            쪽지 남기기
          </span>
        </div>

        <p className="mt-6 break-keep text-[clamp(1.3rem,2.8vw,1.9rem)] font-extrabold leading-[1.3] tracking-[-0.03em] text-ink">
          작업 의뢰는 편하게 쪽지 남겨 주세요
        </p>
        <p className="mt-3 max-w-[560px] break-keep text-[14.5px] leading-[1.75] text-muted md:text-[16px]">
          보내신 쪽지는 공개되지 않고{' '}
          <span className="font-semibold text-ink">소아디자이너에게만 바로 전달</span>돼요.
          확인하는 대로 남겨 주신 연락처로 답장드립니다.
        </p>

        {status === 'success' ? (
          <section
            className="mt-10 rounded-2xl border border-hair bg-white p-7 text-center md:p-12"
            aria-live="polite"
          >
            <Asterisk spokes={8} className="mx-auto h-10 w-10 text-accent" />
            <h2 className="mt-5 break-keep text-[clamp(1.5rem,3.4vw,2.2rem)] font-extrabold tracking-[-0.03em] text-ink">
              쪽지가 전달됐어요!
            </h2>
            <p className="mt-3 break-keep text-[14.5px] leading-[1.75] text-muted md:text-[16px]">
              소중한 의뢰 감사합니다. 확인하는 대로 남겨 주신 연락처로 답장드릴게요.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-accent-strong"
              >
                포트폴리오로 돌아가기
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink bg-white px-6 py-3.5 text-[14px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                새 쪽지 쓰기
              </button>
            </div>
          </section>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 rounded-2xl border border-hair bg-white p-6 md:p-9" noValidate>
            {/* 스팸 방지용 숨김 필드 — 사람에게는 보이지 않습니다 */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="note-honey">회사</label>
              <input
                id="note-honey"
                name="_honey"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honey}
                onChange={(event) => setHoney(event.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="note-name" className={labelClass}>
                  이름 / 업체명 <span className="text-accent">*</span>
                </label>
                <input
                  id="note-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="예: 홍길동 / ○○스토어"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="note-contact" className={labelClass}>
                  회신 연락처 <span className="text-accent">*</span>
                </label>
                <input
                  id="note-contact"
                  name="contact"
                  type="text"
                  required
                  placeholder="이메일 · 카카오톡 · 안심번호 등"
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="note-type" className={labelClass}>
                문의 종류 <span className="font-normal text-subtle">(선택)</span>
              </label>
              <select
                id="note-type"
                name="type"
                value={type}
                onChange={(event) => setType(event.target.value)}
                className={`${fieldClass} appearance-none`}
              >
                <option value="">선택 안 함</option>
                {NOTE_TYPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label htmlFor="note-message" className={labelClass}>
                쪽지 내용 <span className="text-accent">*</span>
              </label>
              <textarea
                id="note-message"
                name="message"
                required
                rows={6}
                placeholder="작업 내용, 원하는 일정, 참고 자료나 링크 등을 편하게 적어 주세요."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className={`${fieldClass} resize-y`}
              />
            </div>

            {status === 'error' ? (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-4 text-[13.5px] leading-[1.7] text-ink"
              >
                <p className="font-semibold text-accent">
                  {needsActivation ? '쪽지함이 아직 활성화 전이에요.' : '쪽지를 보내지 못했어요.'}
                </p>
                <p className="mt-1 break-keep text-muted">
                  {needsActivation
                    ? '소아디자이너가 메일함에서 활성화 링크를 확인하고 있어요. 급한 문의는 아래 이메일로 보내 주세요.'
                    : '잠시 후 다시 시도하거나, 아래 이메일로 같은 내용을 보내 주세요.'}
                  {errorDetail && !needsActivation ? (
                    <span className="block text-[12px] text-subtle">({errorDetail})</span>
                  ) : null}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={fallbackHref}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-accent-strong"
                  >
                    <Mail size={14} aria-hidden="true" />
                    메일로 보내기
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hair px-4 py-2 text-[12.5px] font-medium text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    {copied ? '복사됨' : EMAIL}
                  </button>
                </div>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} aria-hidden="true" />
              {status === 'sending' ? '보내는 중…' : '쪽지 보내기'}
            </button>

            <p className="mt-4 break-keep text-center text-[12px] leading-[1.7] text-subtle">
              입력하신 내용은 사이트에 저장되지 않으며, 소아디자이너의 메일함으로만 전달됩니다.
            </p>
          </form>
        )}
      </main>

      <footer className="border-t border-hair">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-5 py-8 text-[12.5px] text-muted md:px-8">
          <Asterisk spokes={8} className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span>© 2026 Soa Studio · 소아디자이너</span>
        </div>
      </footer>
    </div>
  );
}
