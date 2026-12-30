import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { TOTAL_CAREER } from '../data/site';
import type { Project } from '../types';

export default function Hero({ projects }: { projects: Project[] }) {
  const projectCount = projects.length;

  return (
    <section id="home" className="relative bg-base pt-28 md:pt-40">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <p className="text-[13px] font-semibold tracking-[0.02em] text-accent md:text-[14px]">
          Soa Studio — 제주 기반 프리랜서 디자이너 김소아
        </p>

        <h1 className="mt-5 max-w-[900px] break-keep text-[clamp(2.15rem,5.8vw,4.35rem)] font-extrabold leading-[1.16] tracking-[-0.04em] text-ink md:mt-6">
          브랜드의 전환을 만드는
          <br />
          디자인 &amp; 숏폼
        </h1>

        <p className="mt-6 max-w-[620px] break-keep text-[15.5px] leading-[1.75] text-muted md:mt-8 md:text-[17.5px]">
          상세페이지·웹 디자인, 배너·프로모션, 숏폼·AI 영상 제작까지. 기획부터 디자인·제작·검수까지
          한 사람이 이어 맡아 브랜드의 톤을 일관되게 유지합니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2.5 md:mt-10 md:gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2a2a2a] md:text-[15px]"
          >
            작업 의뢰하기
            <ArrowRight size={16} />
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-hair bg-white px-6 py-3.5 text-[14px] font-semibold text-ink transition-colors hover:border-ink/40 md:text-[15px]"
          >
            작업물 보기
            <ArrowDownRight size={16} />
          </a>
        </div>

        <dl className="mt-14 grid max-w-[640px] grid-cols-3 gap-4 border-t border-hair pt-8 md:mt-20 md:gap-8 md:pt-10">
          <div>
            <dt className="sr-only">경력</dt>
            <dd className="text-[28px] font-extrabold leading-none tracking-[-0.04em] text-ink md:text-[42px]">
              {TOTAL_CAREER}
            </dd>
            <dd className="mt-2.5 text-[13px] text-muted md:text-[14px]">경력</dd>
          </div>
          <div>
            <dt className="sr-only">프로젝트</dt>
            <dd className="text-[28px] font-extrabold leading-none tracking-[-0.04em] text-ink md:text-[42px]">
              {projectCount}
              <span className="align-baseline text-[0.62em] font-bold">+</span>
            </dd>
            <dd className="mt-2.5 text-[13px] text-muted md:text-[14px]">프로젝트</dd>
          </div>
          <div>
            <dt className="sr-only">운영 채널</dt>
            <dd className="text-[28px] font-extrabold leading-none tracking-[-0.04em] text-ink md:text-[42px]">
              4개
            </dd>
            <dd className="mt-2.5 text-[13px] text-muted md:text-[14px]">운영 채널</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
