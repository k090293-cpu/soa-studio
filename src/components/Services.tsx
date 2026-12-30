import { ArrowUpRight, Figma, MessageSquareText, ShoppingBag, Sparkles } from 'lucide-react';
import { MAILTO, PROCESS_STEPS, SERVICE_LINES, TOOL_TILES } from '../data/site';
import Asterisk from './Asterisk';

function ToolIcon({ icon }: { icon: NonNullable<(typeof TOOL_TILES)[number]['icon']> }) {
  if (icon === 'figma') return <Figma size={18} aria-hidden="true" />;
  if (icon === 'store') return <ShoppingBag size={18} aria-hidden="true" />;
  if (icon === 'sparkles') return <Sparkles size={18} aria-hidden="true" />;
  return <MessageSquareText size={18} aria-hidden="true" />;
}

/**
 * PDF 4페이지(Skills)의 깔끔한 타일 리듬을 프리랜서 관점으로 옮긴 섹션 —
 * 의뢰 가능한 3가지 서비스 · Tools & Skills(가짜 퍼센트 없이 타일+이름+용도) · 4단계 진행 방식.
 */
export default function Services() {
  return (
    <section id="services" className="border-t border-hair bg-base py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="flex items-center gap-3">
          <Asterisk spokes={7} className="h-7 w-7 shrink-0 text-accent md:h-9 md:w-9" />
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-none tracking-[-0.02em] text-ink">
            Services.
          </h2>
          <span className="pb-0.5 text-[13.5px] font-semibold text-subtle md:text-[15px]">
            서비스
          </span>
        </div>
        <p className="mt-4 max-w-[620px] break-keep text-[14.5px] leading-[1.7] text-muted md:mt-5 md:text-[15.5px]">
          상세페이지와 웹 디자인, 배너와 마케팅 디자인, 숏폼과 AI 영상까지 — 필요한 범위를 골라
          의뢰할 수 있습니다.
        </p>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {SERVICE_LINES.map((service) => (
            <article
              key={service.index}
              className="group flex flex-col rounded-2xl border border-hair bg-white p-6 transition-colors hover:border-accent/50 md:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[15px] font-semibold tracking-[0.06em] text-accent">
                  {service.index}
                </span>
                <Asterisk
                  spokes={7}
                  className="h-4 w-4 text-accent transition-transform duration-500 group-hover:rotate-90"
                />
              </div>
              <h3 className="mt-5 break-keep text-[20px] font-extrabold leading-[1.3] tracking-[-0.03em] text-ink md:text-[23px]">
                {service.title}
              </h3>
              <p className="mt-3 break-keep text-[14px] leading-[1.75] text-muted">
                {service.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-hair pt-5">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 break-keep text-[13.5px] leading-[1.6] text-ink"
                  >
                    <span className="mt-[8px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`${MAILTO}&body=${encodeURIComponent(`[${service.title}] 문의드립니다.`)}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[13.5px] font-semibold text-ink transition-colors hover:text-accent"
              >
                이 작업 쪽지 남기기 <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        {/* Tools & Skills — PDF 4페이지 타일 느낌, 가짜 퍼센트 없음 */}
        <div className="mt-16 md:mt-20">
          <h3 className="flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.02em] text-ink md:text-[19px]">
            <Asterisk spokes={7} className="h-4 w-4 shrink-0 text-accent md:h-[18px] md:w-[18px]" />
            Tools &amp; Skills
          </h3>
          <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">
            실제 작업물과 이력서에서 확인된 툴만 정리했습니다.
          </p>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 md:mt-6 md:gap-4 lg:grid-cols-4">
            {TOOL_TILES.map((tool) => (
              <li
                key={tool.name}
                className="flex items-center gap-3 rounded-xl border border-hair bg-white p-3 transition-colors hover:border-accent/50 md:gap-3.5 md:p-4"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink font-display text-[13px] font-semibold leading-none text-white md:h-11 md:w-11 md:text-[15px]">
                  {tool.icon ? <ToolIcon icon={tool.icon} /> : tool.mark}
                </span>
                <span className="min-w-0">
                  <span className="block break-keep text-[12.5px] font-bold leading-[1.35] tracking-[-0.01em] text-ink md:text-[14px]">
                    {tool.name}
                  </span>
                  <span className="mt-0.5 block break-keep text-[11px] leading-[1.4] text-subtle md:text-[12px]">
                    {tool.usage}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 진행 방식 */}
        <div className="mt-16 md:mt-20">
          <h3 className="flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.02em] text-ink md:text-[19px]">
            <Asterisk spokes={7} className="h-4 w-4 shrink-0 text-accent md:h-[18px] md:w-[18px]" />
            진행 방식
          </h3>
          <ol className="mt-5 grid gap-6 border-t border-ink/80 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step) => (
              <li key={step.step} className="flex flex-col">
                <span className="font-display text-[13px] font-semibold tracking-[0.08em] text-accent">
                  {step.step}
                </span>
                <span className="mt-1.5 text-[17px] font-bold tracking-[-0.02em] text-ink">
                  {step.title}
                </span>
                <span className="mt-1.5 break-keep text-[13.5px] leading-[1.7] text-muted">
                  {step.description}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
