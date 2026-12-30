import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import { CATEGORY_KO } from '../data/site';
import { getGalleryImages, getVideoInfo, mediaUrl } from '../lib/projects';
import type { Project } from '../types';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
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

      <div className="relative flex h-[94svh] w-full max-w-[1180px] flex-col overflow-hidden rounded-2xl border border-hair bg-white shadow-[0_24px_80px_rgba(0,0,0,0.22)] md:h-[min(88svh,840px)]">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-hair px-4 py-3 md:px-6 md:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5 text-[12px] text-muted">
            <span className="font-semibold text-ink">
              {isVideo ? '영상' : '디자인'}
            </span>
            <span aria-hidden="true" className="text-subtle">
              ·
            </span>
            <span className="truncate">
              {CATEGORY_KO[project.category] || project.categoryLabel}
            </span>
            <span aria-hidden="true" className="hidden text-subtle sm:inline">
              ·
            </span>
            <span className="hidden truncate text-subtle sm:inline">
              {isVideo
                ? video?.orientation === 'portrait'
                  ? '9:16 세로'
                  : '16:9 가로'
                : `이미지 ${images.length}장`}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-hair px-3.5 py-2 text-[12px] font-medium text-ink transition-colors hover:border-ink/40 hover:bg-surface"
          >
            닫기 <X size={14} />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="studio-scroll min-h-0 flex-1 overflow-y-auto md:grid md:grid-cols-[minmax(0,1fr)_340px] md:overflow-hidden"
        >
          {/* 미디어 영역 */}
          <div className="studio-scroll relative bg-surface md:h-full md:overflow-y-auto">
            {video ? (
              <div className="flex min-h-full items-center justify-center p-4 md:p-6">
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
              <div className="mx-auto flex w-full max-w-[760px] flex-col gap-2.5 p-3 md:p-5">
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

          {/* 정보 영역 */}
          <aside className="studio-scroll border-t border-hair bg-white p-5 md:h-full md:overflow-y-auto md:border-l md:border-t-0 md:p-7">
            <div className="flex flex-wrap items-center gap-x-2 text-[12px] text-muted">
              <span>{project.client}</span>
              <span aria-hidden="true" className="text-subtle">
                ·
              </span>
              <span>{project.year}</span>
            </div>

            <h2
              id="project-modal-title"
              className="mt-3 break-keep text-[22px] font-extrabold leading-[1.28] tracking-[-0.03em] text-ink md:text-[26px]"
            >
              {project.title}
            </h2>

            {project.concept ? (
              <p className="mt-3 inline-block rounded-full border border-hair bg-surface px-3 py-1.5 text-[12px] leading-snug text-muted">
                {project.concept}
              </p>
            ) : null}

            {project.overview ? (
              <div className="mt-6">
                <h3 className="text-[12.5px] font-semibold text-ink">개요</h3>
                <p className="mt-2 whitespace-pre-line break-keep text-[13.5px] leading-[1.8] text-muted">
                  {project.overview}
                </p>
              </div>
            ) : null}

            {project.strategy ? (
              <div className="mt-5">
                <h3 className="text-[12.5px] font-semibold text-ink">기획</h3>
                <p className="mt-2 whitespace-pre-line break-keep text-[13.5px] leading-[1.8] text-muted">
                  {project.strategy}
                </p>
              </div>
            ) : null}

            {scope.length > 0 || tools.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-5 border-t border-hair pt-5">
                {scope.length > 0 ? (
                  <div>
                    <h3 className="text-[12.5px] font-semibold text-ink">작업 범위</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {scope.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-hair bg-surface px-2 py-1 text-[11.5px] text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
                {tools.length > 0 ? (
                  <div>
                    <h3 className="text-[12.5px] font-semibold text-ink">사용 툴</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {tools.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-hair bg-surface px-2 py-1 text-[11.5px] text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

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
                className="mt-6 inline-flex w-full items-center justify-between rounded-full border border-hair px-4 py-3 text-[13px] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-surface"
              >
                <span>YouTube에서 보기</span>
                <ArrowUpRight size={15} />
              </a>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
