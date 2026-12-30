import { ArrowUpRight } from 'lucide-react';
import { MAILTO, PROCESS_STEPS, SERVICE_LINES } from '../data/site';

export default function Services() {
  return (
    <section id="services" className="border-t border-hair bg-base py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <p className="text-[13px] font-semibold text-accent md:text-[14px]">서비스</p>
        <h2 className="mt-2 break-keep text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.2] tracking-[-0.035em] text-ink">
          맡길 수 있는 세 가지 작업
        </h2>
        <p className="mt-3 max-w-[620px] break-keep text-[14.5px] leading-[1.7] text-muted md:text-[15.5px]">
          상세페이지와 웹 디자인, 배너와 마케팅 디자인, 숏폼과 AI 영상까지 — 필요한 범위를 골라
          의뢰할 수 있습니다.
        </p>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {SERVICE_LINES.map((service) => (
            <article
              key={service.index}
              className="flex flex-col rounded-2xl border border-hair bg-white p-6 md:p-7"
            >
              <span className="text-[12.5px] font-semibold text-accent">{service.index}</span>
              <h3 className="mt-4 break-keep text-[20px] font-extrabold leading-[1.3] tracking-[-0.03em] text-ink md:text-[22px]">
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
                    <span className="mt-[8px] inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`${MAILTO}&body=${encodeURIComponent(`[${service.title}] 문의드립니다.`)}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[13.5px] font-semibold text-ink transition-colors hover:text-accent"
              >
                이 작업 문의하기 <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>

        {/* 진행 방식 */}
        <div className="mt-16 md:mt-20">
          <h3 className="text-[16px] font-bold tracking-[-0.02em] text-ink md:text-[17px]">
            진행 방식
          </h3>
          <ol className="mt-5 grid gap-6 border-t border-hair pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step) => (
              <li key={step.step} className="flex flex-col">
                <span className="text-[12.5px] font-semibold text-accent">{step.step}</span>
                <span className="mt-2 text-[17px] font-bold tracking-[-0.02em] text-ink">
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
