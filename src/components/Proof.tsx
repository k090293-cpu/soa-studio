import { useMemo } from 'react';
import { TOTAL_CAREER } from '../data/site';
import type { Project } from '../types';
import SectionHead from './SectionHead';

interface Stat {
  code: string;
  en: string;
  value: string;
  unit?: string;
  label: string;
  note: string;
}

export default function Proof({ projects }: { projects: Project[] }) {
  const videoCount = useMemo(
    () => projects.filter((project) => project.category === 'video').length,
    [projects],
  );
  const designCount = useMemo(
    () => projects.filter((project) => ['web', 'promotion', 'ai'].includes(project.category)).length,
    [projects],
  );
  const fieldCount = useMemo(
    () => new Set(projects.map((project) => project.category)).size,
    [projects],
  );

  const stats: Stat[] = [
    {
      code: 'A / 01',
      en: 'EXPERIENCE (경력)',
      value: TOTAL_CAREER,
      label: '실무 경력',
      note: 'SINCE 2018 · 경력표 기준',
    },
    {
      code: 'A / 02',
      en: 'ARCHIVE (작업물)',
      value: String(projects.length),
      unit: '건',
      label: '누적 포트폴리오',
      note: 'LIVE ARCHIVE · 전체 작업물',
    },
    {
      code: 'A / 03',
      en: 'VIDEO (영상)',
      value: String(videoCount),
      unit: '편',
      label: '영상 · AI 숏폼',
      note: '9:16 세로 · YouTube',
    },
    {
      code: 'A / 04',
      en: 'FIELDS (분야)',
      value: String(fieldCount),
      unit: '개',
      label: '핵심 분야',
      note: 'DETAIL · PROMOTION · VIDEO · AI (상세·프로모션·영상·AI)',
    },
  ];

  return (
    <section id="proof" className="relative border-t border-white/10 bg-base py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <SectionHead
          index="01"
          kicker="PROOF (핵심 지표)"
          title={
            <>
              숫자로 보는{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em]">김소아</span>
            </>
          }
          desc={
            <>
              실무 경력표와 라이브 포트폴리오 기준 — {videoCount}편의 영상·AI 숏폼과 {designCount}건의
              디자인 작업물.
            </>
          }
        />

        <div className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0F0F12] md:mt-12 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const borderClass =
              index === 0
                ? ''
                : index === 1
                  ? 'border-l border-white/10'
                  : index === 2
                    ? 'border-t border-white/10 lg:border-l lg:border-t-0'
                    : 'border-l border-t border-white/10 lg:border-t-0';
            return (
              <div key={stat.label} className={`relative p-6 md:p-8 lg:p-9 ${borderClass}`}>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/35">
                  <span>{stat.code}</span>
                  <span>{stat.en}</span>
                </div>
                <div className="mt-7 flex items-baseline font-display text-[clamp(2.1rem,4.1vw,3.75rem)] font-extrabold leading-none tracking-[-0.045em] text-ink">
                  <span>{stat.value}</span>
                  {stat.unit ? (
                    <span className="ml-1.5 font-sans text-[0.4em] font-semibold tracking-normal text-white/55">
                      {stat.unit}
                    </span>
                  ) : null}
                </div>
                <div className="mt-5 text-[13.5px] font-semibold text-white/85">{stat.label}</div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.06em] text-white/35">
                  {stat.note}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
