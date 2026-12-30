import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import { CATEGORY_KO, ROLE_BY_CATEGORY } from '../data/site';
import { getGalleryImages, getVideoInfo, mediaUrl } from '../lib/projects';
import type { Project } from '../types';
import Asterisk from './Asterisk';

/**
 * PDF 5~7페이지(프로젝트 상세) 오마주 —
 * 밝은 화이트 모달 · 상단 레드 ✱ + Project 번호/제목 · 개요 문단 ·
 * 얇은 블랙 가로줄 스펙 표(레드 라벨 / 블랙 값) · 영상 임베드 또는 세로 통스크롤 이미지.
 * (디바이스 목업은 넣지 않습니다.)
 */
export default function ProjectModal({
  project,
  number,
  onClose,
}: {
  project: Project;
  number?: number;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const video = useMemo(() => getVideoInfo(project), [project]);
  const images = useMemo(() => getGalleryImages(project), [project]);
  const isVideo = Boolean(video);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const scope = project.scope || [];
  const tools = project.tools || [];
  const tags = project.tags || [];
  const categoryKo = CATEGORY_KO[project.category] || project.categoryLabel;
  const projectNo = number ? `Project ${String(number).padStart(2, '0')}` : 'Project';
  const role = ROLE_BY_CATEGORY[project.category] || '프리랜서 디자이너';

  const specRows: { label: string; value: string }[] = [];
  if (scope.length > 0) specRows.push({ label: '작업 범위', value: scope.join(' · ') });
  specRows.push({ label: '역할', value: role });
  if (project.year) specRows.push({ label: '연도', value: project.year });
  specRows.push({ label: '카테고리', value: categoryKo });
  if (tools.length > 0) specRows.push({ label: '사용 툴', value: tools.join(' · ') });

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 h-full w-full cursor-default bg-black/45 backdrop-blur-sm"
        onClick={onClose}
        aria-label="모달 닫기"
        tabIndex={-1}
      />

      <div className="relative flex h-[94svh] w-full max-w-[1200px] flex-col overflow-hidden rounded-2xl border border-hair bg-white shadow-[0_24px_80px_rgba(0,0,0,0.22)] md:h-[min(90svh,860px)]">
        {/* 상단 바 */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-hair px-4 py-3 md:px-7 md:py-3.5">
          <div className="flex min-w-0 items-center gap-2 text-[12px] text-muted">
            <Asterisk spokes={7} className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span className="font-semibold text-ink">Portfolio</span>
            <span aria-hidden="true" className="text-subtle">
              ·
            </span>
            <span className="truncate">{categoryKo}</span>
            <span aria-hidden="true" className="hidden text-subtle sm:inline">
              ·
            </span>
            <span className="hidden truncate text-subtle sm:inline">
              {isVideo
                ? video?.orientation === 'portrait'
                  ? '9:16 세로 영상'
                  : '16:9 가로 영상'
                : `이미지 ${images.length}장`}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-hair px-3.5 py-2 text-[12px] font-medium text-ink transition-colors hover:border-ink hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            닫기 <X size={14} aria-hidden="true" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="studio-scroll min-h-0 flex-1 overflow-y-auto md:grid md:grid-cols-[minmax(0,400px)_minmax(0,1fr)] md:overflow-hidden"
        >
          {/* 정보 영역 — PDF 5~7페이지 왼쪽 텍스트 + 스펙 표 */}
          <aside className="studio-scroll border-b border-hair bg-white px-5 py-6 md:h-full md:overflow-y-auto md:border-b-0 md:border-r md:px-8 md:py-8">
            <div className="flex items-center gap-2.5">
              <Asterisk spokes={7} className="h-6 w-6 shrink-0 text-accent md:h-7 md:w-7" />
              <span className="font-display text-[22px] font-bold leading-none tracking-[-0.01em] text-ink md:text-[26px]">
                {projectNo}
              </span>
              <span className="truncate text-[12.5px] font-medium text-subtle md:text-[13.5px]">
                {categoryKo}
              </span>
            </div>

            <h2
              id="project-modal-title"
              className="mt-5 break-keep text-[22px] font-extrabold leading-[1.3] tracking-[-0.03em] text-ink md:text-[27px]"
            >
              {project.title}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-x-2 text-[12.5px] text-subtle">
              {project.client ? <span>{project.client}</span> : null}
              {project.client && project.year ? (
                <span aria-hidden="true" className="text-hair">
                  |
                </span>
              ) : null}
              {project.year ? <span>{project.year}</span> : null}
            </div>

            {project.concept ? (
              <p className="mt-4 inline-block rounded-full border border-hair bg-surface px-3 py-1.5 text-[12px] leading-snug text-muted">
                {project.concept}
              </p>
            ) : null}

            {project.overview ? (
              <div className="mt-6">
                <h3 className="text-[13px] font-bold text-ink">개요</h3>
                <p className="mt-2 whitespace-pre-line break-keep text-[13.5px] leading-[1.8] text-muted">
                  {project.overview}
                </p>
              </div>
            ) : null}

            {project.strategy ? (
              <div className="mt-5">
                <h3 className="text-[13px] font-bold text-ink">기획</h3>
                <p className="mt-2 whitespace-pre-line break-keep text-[13.5px] leading-[1.8] text-muted">
                  {project.strategy}
                </p>
              </div>
            ) : null}

            {/* 스펙 표 — 얇은 블랙 가로줄 · 레드 라벨 · 블랙 값 */}
            <dl className="mt-6 border-t border-ink/80" data-modal-spec>
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 border-b border-ink/80 py-3 md:grid-cols-[86px_minmax(0,1fr)]"
                >
                  <dt className="text-[12.5px] font-semibold leading-[1.6] text-accent">
                    {row.label}
                  </dt>
                  <dd className="break-keep text-[13px] leading-[1.65] text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>

            {tags.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-x-2 gap-y-1.5">
                {tags.map((tag) => (
                  <span key={tag} className="text-[12px] text-subtle">
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}

            {video ? (
              <a
                href={video.watchUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-between rounded-full border border-ink px-4 py-3 text-[13px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <span>YouTube에서 보기</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : null}
          </aside>

          {/* 미디어 영역 — 영상 임베드 또는 세로 통스크롤 이미지 */}
          <div className="studio-scroll relative bg-surface md:h-full md:overflow-y-auto">
            {video ? (
              <div className="flex min-h-full items-center justify-center p-4 md:p-8">
                <div
                  className={`relative overflow-hidden rounded-xl border border-hair bg-black ${
                    video.orientation === 'portrait'
                      ? 'aspect-[9/16] w-full max-w-[min(350px,78vw)]'
                      : 'aspect-video w-full max-w-[760px]'
                  }`}
                >
                  <iframe
                    src={video.embedUrl}
                    title={`${project.title} 영상`}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : images.length > 0 ? (
              <div className="mx-auto flex w-full max-w-[720px] flex-col gap-3 p-4 md:p-7">
                {images.map((image, index) => (
                  <img
                    key={`${image.id || image.url}-${index}`}
                    src={mediaUrl(image.url)}
                    alt={`${project.title} 이미지 ${index + 1}`}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                    className="h-auto w-full rounded-lg border border-hair bg-white"
                  />
                ))}
              </div>
            ) : (
              <div className="flex h-full min-h-[240px] items-center justify-center p-8 text-center text-[13px] text-subtle">
                표시할 이미지가 없습니다.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
