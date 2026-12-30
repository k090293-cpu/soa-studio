import { BRANDS, CAREERS, TOOLS } from '../data/site';
import type { Project } from '../types';
import SectionHead from './SectionHead';

export default function CareerTools({ projects }: { projects: Project[] }) {
  const projectCount = projects.length;

  return (
    <section id="career" className="relative border-t border-white/10 bg-base py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <SectionHead
          index="04"
          kicker="CAREER & TOOLS (경력 · 툴)"
          title={
            <>
              함께한 브랜드 &amp; 사용하는{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em]">툴</span>
            </>
          }
          desc="실무에서 검증된 경력 5곳과 실제로 쓰는 툴, 그리고 함께 작업한 브랜드입니다."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/40">
              <span>CAREER — 실무 경력 5곳</span>
              <span className="text-white/30">2018 — NOW (현재)</span>
            </div>
            <ul className="mt-5 border-t border-white/10">
              {CAREERS.map((career, index) => (
                <li
                  key={career.company}
                  className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-b border-white/10 py-5 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-x-6 md:py-6"
                >
                  <span className="font-mono text-[10px] tracking-[0.1em] text-white/30 md:text-[10.5px]">
                    ({String(index + 1).padStart(2, '0')})
                  </span>
                  <div>
                    <div className="text-[17px] font-semibold tracking-[-0.02em] text-ink md:text-[19px]">
                      {career.company}
                    </div>
                    <div className="mt-1 text-[13px] leading-relaxed text-white/50">
                      {career.role}
                    </div>
                  </div>
                  <div className="col-start-2 font-mono text-[10.5px] tracking-[0.06em] text-white/45 md:col-start-3 md:text-right">
                    {career.period}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="font-mono text-[10px] tracking-[0.2em] text-white/40">
              TOOLS — 사용하는 툴
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {TOOLS.map((tool, index) => (
                <span
                  key={tool}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[13px] text-white/80 transition-colors hover:border-white/30 hover:bg-white hover:text-black"
                >
                  <span className="font-mono text-[9.5px] text-white/30 transition-colors group-hover:text-black/45">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {tool}
                </span>
              ))}
            </div>
            <p className="mt-5 break-keep text-[12px] leading-relaxed text-white/35">
              실무에서 직접 사용하는 툴만 담았습니다. — {projectCount}건의 작업물에 실제로 쓰인 툴과
              함께 정리했습니다.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-10 md:mt-16">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/40">
            <span>TOGETHER WITH — 함께한 브랜드</span>
            <span className="text-white/30">{BRANDS.length} BRANDS (브랜드 {BRANDS.length})</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {BRANDS.map((brand) => (
              <span
                key={brand}
                className="rounded-full border border-white/10 px-4 py-2 text-[13px] text-white/65 transition-colors hover:border-white/35 hover:text-white"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
