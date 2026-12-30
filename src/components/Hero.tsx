import { useEffect, useMemo, useState } from 'react';
import { mediaUrl } from '../lib/projects';
import type { Project } from '../types';

interface SlideDef {
  key: string;
  label: string;
  projectId: string;
  fallbackImage: string;
  caption: string;
  position: string;
}

/** 히어로 배경 슬라이드 — 소아 님의 실제 대표 작업물(라이브 API의 최신 이미지) */
const SLIDE_DEFS: SlideDef[] = [
  {
    key: 'ai-video',
    label: 'AI 영상',
    projectId: 'proj-1797904246294',
    fallbackImage: '/api/media/52ab3611a08b9259f382a1182e0bfab3.jpg',
    caption: '더득 — 다이닝 AI 컷',
    position: 'center 36%',
  },
  {
    key: 'detail',
    label: '상세페이지',
    projectId: 'proj-1797582257622',
    fallbackImage: '/api/media/ae7bed9d94552cff662993884bd184ff.jpg',
    caption: '제주 유기농 노지 감귤 상세페이지',
    position: 'center 24%',
  },
  {
    key: 'promotion',
    label: '프로모션',
    projectId: 'proj-1797561398373',
    fallbackImage: '/api/media/243d57a638b4f1d85937459003623861.jpg',
    caption: '마스타하이볼 — 토마토해물파스탕 포스터',
    position: 'center 44%',
  },
  {
    key: 'shorts',
    label: '브랜드 숏폼',
    projectId: 'proj-1797903879047',
    fallbackImage: '/api/media/c6fdda2d51501d5e0c4ac51fd643d50b.jpg',
    caption: 'AI 드라마 — 편지 한 장, 제주',
    position: 'center 42%',
  },
];

const SLIDE_DURATION = 6000;
const TICKS_PER_SLIDE = 6;
const TICKS_TOTAL = TICKS_PER_SLIDE * SLIDE_DEFS.length;

export default function Hero({ projects }: { projects: Project[] }) {
  const slides = useMemo(
    () =>
      SLIDE_DEFS.map((def) => {
        const project = projects.find((item) => item.id === def.projectId);
        return { ...def, image: mediaUrl(project?.image || def.fallbackImage) };
      }),
    [projects],
  );

  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAuto(!reduced);
  }, []);

  useEffect(() => {
    setProgress(0);
    if (!auto) return;
    const started = performance.now();
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const value = Math.min(1, (performance.now() - started) / SLIDE_DURATION);
      if (value >= 1) {
        setActive((current) => (current + 1) % slides.length);
        return;
      }
      setProgress(value);
    }, 80);
    return () => window.clearInterval(timer);
  }, [active, auto, slides.length]);

  const goTo = (index: number) => {
    setActive(index);
    setProgress(0);
  };

  const filledTicks = active * TICKS_PER_SLIDE + Math.round(progress * TICKS_PER_SLIDE);
  const current = slides[active];

  return (
    <section id="home" className="relative isolate min-h-[100svh] w-full overflow-hidden bg-base">
      {/* 풀블리드 배경 슬라이드 */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, index) => (
          <img
            key={slide.key}
            src={slide.image}
            alt=""
            draggable={false}
            loading="eager"
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            style={{ objectPosition: slide.position }}
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1800ms] ease-out will-change-transform ${
              index === active ? 'scale-100 opacity-100' : 'scale-[1.05] opacity-0'
            }`}
          />
        ))}
      </div>

      {/* 어두운 시네마틱 오버레이 — 왼쪽 텍스트 가독성 확보 */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,12,0.94)_0%,rgba(10,10,12,0.74)_34%,rgba(10,10,12,0.3)_68%,rgba(10,10,12,0.48)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,12,0.78)_0%,rgba(10,10,12,0.06)_26%,rgba(10,10,12,0.24)_56%,rgba(10,10,12,0.95)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_95%_at_52%_42%,transparent_42%,rgba(10,10,12,0.55)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col px-5 pb-7 pt-[104px] md:px-10 md:pb-10 md:pt-[128px]">
        <div className="hero-rise hidden justify-end font-mono text-[10px] tracking-[0.22em] text-white/45 md:flex">
          SELECTED WORKS (선별 작업물) · 2018 — 2026 · {projects.length} WORKS ({projects.length}건)
        </div>

        <div className="flex-1" aria-hidden="true" />

        <div className="max-w-[1120px]">
          <div className="hero-rise hero-rise-delay-1 mb-5 flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-white/55 md:mb-7 md:text-[10.5px]">
            <span className="inline-block h-[5px] w-[5px] rounded-full bg-accent" />
            <span>SOA STUDIO — KIM SOA · JEJU</span>
          </div>

          <h1 className="hero-rise hero-rise-delay-2 headline-safe font-display text-[clamp(2.45rem,10.2vw,8.75rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink">
            Designs people
            <br />
            <span className="mr-[0.06em] align-baseline font-serif text-[1.04em] font-normal italic tracking-[-0.01em]">
              actually
            </span>{' '}
            <span className="whitespace-nowrap">stop for.</span>
          </h1>

          <p className="hero-rise hero-rise-delay-3 mt-7 max-w-[460px] break-keep text-[14.5px] leading-[1.78] text-white/70 md:mt-8 md:text-[16.5px]">
            상세페이지·프로모션·숏폼·AI 이미지·영상까지 — 7년 차 디자이너 김소아의 스튜디오.
          </p>
          <p className="hero-rise hero-rise-delay-3 mt-3 font-mono text-[10.5px] tracking-[0.14em] text-white/45 md:text-[11px]">
            ( 사람들이 멈춰 서는 디자인 )
          </p>
        </div>

        <div className="hero-rise hero-rise-delay-3 mt-9 flex flex-col gap-5 md:mt-14 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="히어로 챕터">
              {slides.map((slide, index) => (
                <button
                  key={slide.key}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  onClick={() => goTo(index)}
                  className={`rounded-full border px-4 py-2 text-[12px] font-medium transition-all duration-300 md:px-5 md:py-2.5 md:text-[13px] ${
                    index === active
                      ? 'border-[#F5F5F2] bg-[#F5F5F2] text-[#0A0A0C]'
                      : 'border-white/25 bg-black/25 text-white/80 backdrop-blur-md hover:border-white/60 hover:text-white'
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex items-center gap-[3px] md:gap-[5px]" aria-hidden="true">
                {Array.from({ length: TICKS_TOTAL }).map((_, index) => (
                  <span
                    key={index}
                    className={`h-[2px] w-[6px] rounded-full transition-colors duration-200 md:w-[12px] ${
                      index < filledTicks ? 'bg-white' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
              <div className="font-mono text-[9.5px] tracking-[0.14em] text-white/50 md:text-[10px]">
                <span className="text-white/90">
                  {String(active + 1).padStart(2, '0')}
                </span>{' '}
                / {String(slides.length).padStart(2, '0')} · {current.caption}
              </div>
            </div>
          </div>

          <a
            href="#proof"
            className="hidden shrink-0 items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-white/50 transition-colors hover:text-white md:inline-flex"
          >
            <span>SCROLL TO EXPLORE (아래로 스크롤)</span>
            <span className="relative inline-block h-10 w-px overflow-hidden bg-white/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-bounce bg-white/80" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
