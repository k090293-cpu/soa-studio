import { ArrowDownRight, ArrowRight } from 'lucide-react';
import Asterisk from './Asterisk';
import ContactStrip from './ContactStrip';

/**
 * PDF 1페이지(표지) 오마주 —
 * 화이트 여백 · 레드 트래킹 라벨 · 초대형 레드 "Portfoli✱" 워드마크 위에
 * 겹치는 블랙 스크립트 서명 "Soa Designer" · 하단 연락처 바.
 */
export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col bg-base pt-[68px] md:pt-[76px]">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-6 pt-10 text-center md:px-8 md:pb-10 md:pt-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent md:text-[13px] md:tracking-[0.36em]">
          Freelance Designer
        </p>

        <div className="relative mt-8 md:mt-12">
          <h1
            className="flex items-center justify-center whitespace-nowrap font-display text-[clamp(3.3rem,13.2vw,11.5rem)] font-bold leading-[0.88] tracking-[-0.045em] text-accent"
            aria-label="Portfoli — 프리랜서 디자이너 소아디자이너 포트폴리오"
          >
            <span aria-hidden="true">Portfoli</span>
            <Asterisk
              spokes={8}
              className="ml-[0.02em] mt-[0.02em] h-[0.72em] w-[0.72em] shrink-0"
            />
          </h1>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[84%] -translate-x-1/2 -translate-y-1/2 -rotate-[5deg] whitespace-nowrap font-script text-[clamp(2.2rem,6.8vw,5.8rem)] font-semibold leading-none text-ink md:top-[70%]"
          >
            Soa Designer
          </span>
        </div>

        <p className="mt-16 max-w-[560px] break-keep text-[14px] leading-[1.75] text-muted md:mt-24 md:text-[17px]">
          상세페이지·웹 디자인, 배너·마케팅, 숏폼·AI 영상 —
          <br className="hidden sm:block" /> 기획부터 디자인·제작·검수까지 한 사람이 이어 맡습니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 md:mt-10 md:gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-hair bg-white px-6 py-3 text-[13.5px] font-semibold text-ink transition-colors hover:border-ink md:text-[14.5px]"
          >
            작업물 보기
            <ArrowDownRight size={16} aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-accent-strong md:text-[14.5px]"
          >
            쪽지 남기기
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-8 md:px-8 md:pb-10">
        <ContactStrip className="justify-center border-t border-hair pt-6" />
      </div>
    </section>
  );
}
