import { ChevronDown, Plus, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  formatUpdatedDate,
  isAnimatedCover,
  matchesQuery,
  pinAnimatedFirst,
  sortByName,
} from '../lib/projects';
import type { Project } from '../types';
import ProjectModal from './ProjectModal';
import SectionHead from './SectionHead';
import WorkCard from './WorkCard';

interface Tab {
  key: string;
  label: string;
  match: (project: Project) => boolean;
}

type SortKey = 'recent' | 'name';

const VIDEO_TABS: Tab[] = [
  { key: 'all', label: '전체', match: () => true },
  { key: 'deodeuk', label: '더득', match: (p) => p.client.includes('더득') },
  { key: 'aitamla', label: '아이탐라', match: (p) => p.client.includes('아이탐라') },
  { key: 'njd', label: '나는제주다', match: (p) => p.client.includes('나는제주다') },
  { key: 'cuebly', label: '큐블리', match: (p) => p.client.includes('큐블리') },
  {
    key: 'etc',
    label: '기타',
    match: (p) =>
      !['더득', '아이탐라', '나는제주다', '큐블리'].some((name) => p.client.includes(name)),
  },
];

const DESIGN_TABS: Tab[] = [
  { key: 'all', label: '전체', match: () => true },
  { key: 'web', label: '상세페이지', match: (p) => p.category === 'web' },
  { key: 'promotion', label: '프로모션 · 배너', match: (p) => p.category === 'promotion' },
  { key: 'ai', label: 'AI (AI 디자인)', match: (p) => p.category === 'ai' },
];

const INITIAL_VISIBLE = 10;
const PAGE_SIZE = 10;

function WorkBlock({
  blockIndex,
  kind,
  unit,
  title,
  meta,
  tabs,
  base,
  variant,
  onOpen,
}: {
  blockIndex: string;
  kind: string;
  unit: string;
  title: ReactNode;
  meta: string;
  tabs: Tab[];
  base: Project[];
  variant: 'video' | 'design';
  onOpen: (project: Project) => void;
}) {
  const [activeTab, setActiveTab] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('recent');
  const [visible, setVisible] = useState(INITIAL_VISIBLE);

  useEffect(() => {
    setVisible(INITIAL_VISIBLE);
  }, [activeTab, query, sort]);

  const currentTab = tabs.find((tab) => tab.key === activeTab) ?? tabs[0];

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tab of tabs) counts[tab.key] = base.filter(tab.match).length;
    return counts;
  }, [base, tabs]);

  const filtered = useMemo(() => {
    const list = base.filter((project) => currentTab.match(project) && matchesQuery(project, query));
    return sort === 'name' ? sortByName(list) : pinAnimatedFirst(list);
  }, [base, currentTab, query, sort]);

  const animatedTotal = useMemo(() => base.filter(isAnimatedCover).length, [base]);
  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - visible;

  const reset = () => {
    setActiveTab('all');
    setQuery('');
    setSort('recent');
  };

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-white/40">
            <span className="text-white/70">( {blockIndex} )</span>
            <span>{kind}</span>
          </div>
          <h3 className="mt-3 text-[clamp(1.65rem,2.9vw,2.6rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-ink">
            {title}
          </h3>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] tracking-[0.08em] text-white/45">
            <span className="text-white/80">
              {base.length}
              {unit}
            </span>
            <span aria-hidden="true">·</span>
            <span>{meta}</span>
            <span aria-hidden="true">·</span>
            <span className="text-white/65">MOTION (모션) {animatedTotal}</span>
          </div>
        </div>

        <div
          className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:justify-end"
          role="tablist"
          aria-label={`${kind} 카테고리`}
        >
          {tabs.map((tab) => {
            const active = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                  active
                    ? 'border-[#F5F5F2] bg-[#F5F5F2] text-[#0A0A0C]'
                    : 'border-white/15 bg-white/[0.02] text-white/60 hover:border-white/35 hover:text-white'
                }`}
              >
                {tab.label}
                <span
                  className={`font-mono text-[9.5px] tracking-normal ${
                    active ? 'text-black/50' : 'text-white/35'
                  }`}
                >
                  {tabCounts[tab.key] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[330px]">
          <Search
            size={15}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
          />
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="제목 · 태그 · 클라이언트 검색"
            aria-label={`${kind} 작업물 검색`}
            className="w-full rounded-full border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-9 text-[12.5px] text-white/85 outline-none transition-colors placeholder:text-white/35 focus:border-white/40"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="검색어 지우기"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-white"
            >
              <X size={14} />
            </button>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-3 md:justify-end">
          <span className="font-mono text-[10px] tracking-[0.1em] text-white/40">
            SHOWING (표시) <span className="text-white/75">{Math.min(visible, filtered.length)}</span> /{' '}
            {filtered.length}
          </span>
          <div className="relative inline-flex items-center">
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              aria-label={`${kind} 정렬`}
              className="appearance-none rounded-full border border-white/10 bg-white/[0.03] py-2.5 pl-4 pr-9 text-[12px] font-medium text-white/75 outline-none transition-colors hover:border-white/25 focus-visible:border-white/50"
            >
              <option value="recent" className="bg-[#111114]">
                최신순
              </option>
              <option value="name" className="bg-[#111114]">
                이름순
              </option>
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute right-3 text-white/45"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {shown.length > 0 ? (
        <div className="mt-7 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:grid-cols-3 md:gap-x-5 md:gap-y-10 lg:grid-cols-4 xl:grid-cols-5">
          {shown.map((project, index) => (
            <WorkCard
              key={project.id}
              project={project}
              index={index}
              variant={variant}
              onOpen={onOpen}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
          <p className="text-[14px] font-semibold text-white/70">검색 결과가 없습니다.</p>
          <p className="mt-1.5 text-[12.5px] text-white/40">
            다른 키워드나 카테고리를 골라 보세요.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 rounded-full border border-white/15 px-4 py-2 text-[12px] text-white/75 transition-colors hover:bg-white hover:text-black"
          >
            필터 초기화
          </button>
        </div>
      )}

      {filtered.length > 0 ? (
        <div className="mt-10 flex justify-center">
          {remaining > 0 ? (
            <button
              type="button"
              onClick={() => setVisible((value) => Math.min(filtered.length, value + PAGE_SIZE))}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-[12.5px] font-medium text-white/80 transition-colors hover:border-white/40 hover:bg-white hover:text-black"
            >
              <Plus size={15} />
              더 보기
              <span className="font-mono text-[10px] opacity-55">{remaining}건 남음</span>
            </button>
          ) : filtered.length > INITIAL_VISIBLE ? (
            <button
              type="button"
              onClick={() => setVisible(INITIAL_VISIBLE)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-[12.5px] font-medium text-white/60 transition-colors hover:text-white"
            >
              접기
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function Work({
  projects,
  updatedAt,
}: {
  projects: Project[];
  updatedAt?: string;
}) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const videoProjects = useMemo(
    () => projects.filter((project) => project.category === 'video'),
    [projects],
  );
  const designProjects = useMemo(
    () => projects.filter((project) => project.category !== 'video'),
    [projects],
  );

  return (
    <section id="work" className="relative border-t border-white/10 bg-base py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <SectionHead
          index="02"
          kicker="WORK (작업물)"
          title={
            <>
              최근{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em]">작업물</span>
            </>
          }
          desc="기존 포트폴리오와 같은 라이브 아카이브를 그대로 보여 줍니다. 카드를 누르면 영상이 재생되거나 원본 이미지를 세로로 이어 볼 수 있습니다."
          aside={`LIVE ARCHIVE (라이브 아카이브) · ${projects.length} WORKS (${projects.length}건) · SYNC (동기화) ${formatUpdatedDate(updatedAt)}`}
        />

        <div className="mt-12 md:mt-16">
          <WorkBlock
            blockIndex="02-A"
            kind="VIDEO · 숏폼 & AI 영상"
            unit="편"
            title={
              <>
                숏폼 &amp;{' '}
                <span className="font-serif font-normal italic tracking-[-0.01em]">AI</span> 영상
              </>
            }
            meta="9:16 세로 · YouTube"
            tabs={VIDEO_TABS}
            base={videoProjects}
            variant="video"
            onOpen={setActiveProject}
          />
        </div>

        <div className="mt-16 border-t border-white/10 pt-16 md:mt-20 md:pt-20">
          <WorkBlock
            blockIndex="02-B"
            kind="DESIGN · 상세페이지 · 배너 · AI"
            unit="건"
            title={
              <>
                상세페이지 · 배너 ·{' '}
                <span className="font-serif font-normal italic tracking-[-0.01em]">AI</span>
              </>
            }
            meta="4:5 카드 · 움직이는 목업 우선 · 최신 날짜순"
            tabs={DESIGN_TABS}
            base={designProjects}
            variant="design"
            onOpen={setActiveProject}
          />
        </div>
      </div>

      {activeProject ? (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      ) : null}
    </section>
  );
}
