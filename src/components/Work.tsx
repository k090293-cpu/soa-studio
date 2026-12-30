import { Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { formatUpdatedDate, pinAnimatedFirst } from '../lib/projects';
import type { Project } from '../types';
import Asterisk from './Asterisk';
import ProjectModal from './ProjectModal';
import WorkCard from './WorkCard';

interface Tab {
  key: string;
  label: string;
  match: (project: Project) => boolean;
}

const TABS: Tab[] = [
  { key: 'all', label: '전체', match: () => true },
  { key: 'web', label: '상세페이지', match: (p) => p.category === 'web' },
  { key: 'promotion', label: '배너·프로모션', match: (p) => p.category === 'promotion' },
  { key: 'video', label: '영상', match: (p) => p.category === 'video' },
  { key: 'ai', label: 'AI', match: (p) => p.category === 'ai' },
];

const INITIAL_VISIBLE = 12;
const PAGE_SIZE = 12;

export default function Work({
  projects,
  updatedAt,
}: {
  projects: Project[];
  updatedAt?: string;
}) {
  const [activeTab, setActiveTab] = useState('all');
  const [visible, setVisible] = useState(INITIAL_VISIBLE);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    setVisible(INITIAL_VISIBLE);
  }, [activeTab]);

  const currentTab = TABS.find((tab) => tab.key === activeTab) ?? TABS[0];

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tab of TABS) counts[tab.key] = projects.filter(tab.match).length;
    return counts;
  }, [projects]);

  const filtered = useMemo(() => {
    const list = projects.filter(currentTab.match);
    // 움직이는 GIF 표지를 맨 위에 고정하고, 그 아래는 최신 날짜순
    return pinAnimatedFirst(list);
  }, [projects, currentTab]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - visible;

  const activeNumber = activeProject
    ? projects.findIndex((project) => project.id === activeProject.id) + 1
    : 0;

  return (
    <section id="work" className="border-t border-hair bg-base py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Asterisk spokes={7} className="h-7 w-7 shrink-0 text-accent md:h-9 md:w-9" />
              <h2 className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-none tracking-[-0.02em] text-ink">
                Work.
              </h2>
              <span className="pb-0.5 text-[13.5px] font-semibold text-subtle md:text-[15px]">
                작업물
              </span>
            </div>
            <p className="mt-4 max-w-[560px] break-keep text-[14.5px] leading-[1.7] text-muted md:mt-5 md:text-[15.5px]">
              상세페이지·배너·영상·AI까지, 지금까지 만든 {projects.length}건의 작업을 모았습니다.
              카드를 누르면 영상이 재생되거나 원본 이미지를 이어서 볼 수 있습니다.
            </p>
          </div>
          <p className="shrink-0 text-[12.5px] text-subtle">
            총 {projects.length}건 · 업데이트 {formatUpdatedDate(updatedAt)}
          </p>
        </div>

        {/* 필터 탭 */}
        <div
          className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:mt-10 md:flex-wrap md:px-0"
          role="tablist"
          aria-label="작업물 카테고리"
        >
          {TABS.map((tab) => {
            const active = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'border-accent bg-accent text-white'
                    : 'border-hair bg-white text-muted hover:border-accent/50 hover:text-accent'
                }`}
              >
                {tab.label}
                <span className={`text-[12px] font-medium ${active ? 'text-white/75' : 'text-subtle'}`}>
                  ({tabCounts[tab.key] ?? 0})
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-[12.5px] text-subtle">
          <span>
            {currentTab.label} <span className="font-semibold text-ink">{filtered.length}</span>건
          </span>
          <span>
            {Math.min(visible, filtered.length)} / {filtered.length}건 표시
          </span>
        </div>

        {shown.length > 0 ? (
          <div
            className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-7 md:gap-y-12"
            data-work-grid
          >
            {shown.map((project) => (
              <WorkCard
                key={project.id}
                project={project}
                variant={project.category === 'video' ? 'video' : 'design'}
                onOpen={setActiveProject}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-hair px-6 py-16 text-center">
            <p className="text-[14px] font-semibold text-muted">표시할 작업물이 없습니다.</p>
          </div>
        )}

        {filtered.length > INITIAL_VISIBLE ? (
          <div className="mt-12 flex justify-center">
            {remaining > 0 ? (
              <button
                type="button"
                onClick={() => setVisible((value) => Math.min(filtered.length, value + PAGE_SIZE))}
                className="inline-flex items-center gap-2 rounded-full border border-hair bg-white px-6 py-3 text-[13.5px] font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Plus size={15} aria-hidden="true" />
                더 보기
                <span className="text-[12px] font-medium text-subtle">{remaining}건 남음</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisible(INITIAL_VISIBLE)}
                className="inline-flex items-center gap-2 rounded-full border border-hair bg-white px-6 py-3 text-[13.5px] font-medium text-muted transition-colors hover:border-ink hover:text-ink"
              >
                접기
              </button>
            )}
          </div>
        ) : null}
      </div>

      {activeProject ? (
        <ProjectModal
          project={activeProject}
          number={activeNumber > 0 ? activeNumber : undefined}
          onClose={() => setActiveProject(null)}
        />
      ) : null}
    </section>
  );
}
