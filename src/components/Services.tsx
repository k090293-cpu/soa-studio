import { ArrowUpRight } from 'lucide-react';
import { MAILTO, SERVICE_LINES } from '../data/site';
import SectionHead from './SectionHead';

export default function Services() {
  return (
    <section id="services" className="relative border-t border-white/10 bg-base py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <SectionHead
          index="05"
          kicker="SERVICES (서비스)"
          title={
            <>
              세 가지{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em]">제작</span> 라인
            </>
          }
          desc="상세페이지와 프로모션, 숏폼과 브랜드 영상, 그리고 AI 이미지·영상까지 — 필요한 범위를 골라 의뢰할 수 있습니다."
        />

        <div className="mt-10 grid gap-3.5 md:mt-12 md:grid-cols-3 md:gap-5">
          {SERVICE_LINES.map((service) => (
            <article
              key={service.index}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#0F0F12] p-6 transition-colors duration-300 hover:border-white/25 hover:bg-[#131317] md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-[44px] font-extrabold leading-none tracking-[-0.05em] text-white/20 transition-colors group-hover:text-white/35 md:text-[54px]">
                  {service.index}
                </span>
                <span className="mt-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-white/50">
                  {service.tag}
                </span>
              </div>

              <h3 className="mt-7 break-keep text-[22px] font-extrabold tracking-[-0.03em] text-ink md:text-[26px]">
                {service.title}
              </h3>
              <p className="mt-3 break-keep text-[13.5px] leading-[1.8] text-white/60">
                {service.description}
              </p>

              <dl className="mt-7 border-t border-white/10">
                {service.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3"
                  >
                    <dt className="shrink-0 font-mono text-[9.5px] tracking-[0.18em] text-white/35">
                      {spec.label}
                    </dt>
                    <dd className="break-keep text-right text-[12.5px] text-white/75">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 space-y-2.5">
                {service.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 break-keep text-[12.5px] leading-[1.6] text-white/65"
                  >
                    <span className="mt-[7px] inline-block h-[5px] w-[5px] shrink-0 rounded-full bg-white/30" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`${MAILTO}&body=${encodeURIComponent(`[${service.title}] 문의드립니다.`)}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[12.5px] font-semibold text-white/85 transition-all duration-300 group-hover:gap-2.5 group-hover:text-white"
              >
                이 라인 문의하기 <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
