import { ArrowUpRight } from 'lucide-react';
import { EMAIL, OLD_PORTFOLIO_URL, TOTAL_CAREER } from '../data/site';
import SectionHead from './SectionHead';

const FACTS = [
  { label: 'NAME (이름)', value: '김소아', sub: 'KIM SOA' },
  { label: 'BASE (거주지)', value: '제주시', sub: 'JEJU, KR' },
  { label: 'EXPERIENCE (경력)', value: TOTAL_CAREER, sub: 'SINCE 2018' },
  { label: 'EMAIL (이메일)', value: EMAIL, sub: 'CONTACT (연락처)' },
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/10 bg-base py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHead
              index="06"
              kicker="ABOUT (소개)"
              title={
                <>
                  멈춰 보는 장면을{' '}
                  <span className="font-serif font-normal italic tracking-[-0.01em]">만듭니다.</span>
                </>
              }
            />
          </div>

          <div className="lg:col-span-8 lg:pt-2">
            <p className="break-keep text-[17px] font-semibold leading-[1.75] tracking-[-0.02em] text-white/90 md:text-[20px]">
              2018년부터 쇼핑몰과 브랜드의 상세페이지·프로모션을 만들었고, 지금은 제주에서 AI
              영상과 숏폼까지 넓혀 일하고 있습니다.
            </p>
            <p className="mt-4 max-w-[720px] break-keep text-[13.5px] leading-[1.9] text-white/55 md:text-[14.5px]">
              보기 좋은 화면을 넘어, 고객이 실제로 멈춰 보고 끝까지 읽게 만드는 구성과 템포를
              중요하게 생각합니다. 기획부터 디자인·영상 제작·검수까지 한 사람이 이어 맡아, 브랜드의
              톤이 흔들리지 않게 마무리합니다.
            </p>

            <dl className="mt-10 grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
              {FACTS.map((fact, index) => (
                <div
                  key={fact.label}
                  className={`border-b border-white/10 py-5 md:border-b-0 md:py-6 ${
                    index > 0 ? 'md:border-l md:border-white/10 md:pl-5' : ''
                  }`}
                >
                  <dt className="font-mono text-[9.5px] tracking-[0.2em] text-white/35">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 break-all text-[14px] font-semibold tracking-[-0.01em] text-white/85">
                    {fact.value}
                  </dd>
                  <dd className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-white/30">
                    {fact.sub}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={OLD_PORTFOLIO_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[12px] font-medium text-white/70 transition-colors hover:border-white/40 hover:bg-white hover:text-black"
            >
              기존 포트폴리오 보기 · soa-eight.vercel.app <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
