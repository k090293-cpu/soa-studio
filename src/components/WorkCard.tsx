import { Play } from 'lucide-react';
import { isAnimatedCover, mediaUrl } from '../lib/projects';
import type { Project } from '../types';

interface WorkCardProps {
  project: Project;
  index: number;
  variant: 'video' | 'design';
  onOpen: (project: Project) => void;
}

export default function WorkCard({ project, index, variant, onOpen }: WorkCardProps) {
  const animated = isAnimatedCover(project);

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
      aria-label={`${project.title} 크게 보기`}
      data-work-id={project.id}
      data-work-variant={variant}
    >
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#151518] transition-colors duration-300 group-hover:border-white/35 ${
          variant === 'video' ? 'aspect-[9/16]' : 'aspect-[4/5]'
        }`}
      >
        <img
          src={mediaUrl(project.image)}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${
            variant === 'video' ? 'object-center' : 'object-top'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />

        <span className="absolute left-2.5 top-2.5 rounded-md border border-white/10 bg-black/55 px-2 py-1 font-mono text-[9.5px] tracking-[0.08em] text-white/80 backdrop-blur-sm">
          ( {String(index + 1).padStart(2, '0')} )
        </span>

        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/55 px-2 py-1 font-mono text-[9px] tracking-[0.12em] text-white/80 backdrop-blur-sm">
          {animated ? (
            <>
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              MOTION (모션)
            </>
          ) : variant === 'video' ? (
            '9:16'
          ) : (
            '4:5'
          )}
        </span>

        {variant === 'video' ? (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/45 bg-white/15 text-white backdrop-blur-md">
              <Play size={16} fill="currentColor" />
            </span>
          </span>
        ) : (
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="font-mono text-[9px] tracking-[0.1em] text-white/80">VIEW WORK (작업 보기)</span>
            <span className="font-mono text-[9px] tracking-[0.16em] text-white/60">↗</span>
          </span>
        )}
      </div>

      <h4 className="mt-3 line-clamp-2 break-keep text-[14px] font-semibold leading-[1.45] tracking-[-0.01em] text-white/90 transition-colors group-hover:text-white md:text-[15px]">
        {project.title}
      </h4>
      <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.08em] text-white/40">
        <span className="truncate">{project.client}</span>
        <span aria-hidden="true">·</span>
        <span>{project.year}</span>
      </div>
    </button>
  );
}
