import { Play } from 'lucide-react';
import { CATEGORY_KO } from '../data/site';
import { mediaUrl } from '../lib/projects';
import type { Project } from '../types';

interface WorkCardProps {
  project: Project;
  variant: 'video' | 'design';
  onOpen: (project: Project) => void;
}

export default function WorkCard({ project, variant, onOpen }: WorkCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-2"
      aria-label={`${project.title} 크게 보기`}
      data-work-id={project.id}
      data-work-variant={variant}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-hair bg-surface">
        <img
          src={mediaUrl(project.image)}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
        {variant === 'video' ? (
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm">
            <Play size={11} fill="currentColor" />
          </span>
        ) : null}
      </div>

      <div className="mt-3">
        <div className="text-[11.5px] font-semibold tracking-[0.01em] text-accent md:text-[12px]">
          {CATEGORY_KO[project.category] || project.categoryLabel}
        </div>
        <h3 className="mt-1 line-clamp-2 break-keep text-[14px] font-semibold leading-[1.45] tracking-[-0.01em] text-ink md:text-[15.5px]">
          {project.title}
        </h3>
      </div>
    </button>
  );
}
