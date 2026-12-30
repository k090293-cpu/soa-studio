import {
  PERFORMANCE_BASIS,
  PERFORMANCE_CHANNELS,
  type PerformanceChannel,
} from '../data/performance';
import SectionHead from './SectionHead';

/**
 * PERFORMANCE 섹션 — 채널 운영 성과 및 성과표 (다크 시네마틱 버전).
 *
 * [배치] App.tsx 의 <Work /> 바로 아래, <CareerTools /> 위.
 *
 * 다크 무드 유지:
 *  · bg-base(#0A0A0C) 위 bg-[#0F0F12] 카드 · white/10 헤어라인 · text-ink · 최소한의 accent 점
 *  · 기존 SectionHead 컴포넌트와 font-display / font-serif / font-mono 토큰을 그대로 사용
 *  · 데스크톱(lg+)은 6열 성과표, 모바일은 카드 스택으로 전환해 가로 넘침을 막습니다
 *  · 수치는 src/data/performance.ts 의 원문 값만 그대로 출력합니다 (임의 추정 없음)
 */

const platformWithKo = (platform: string): string => {
  const key = platform.toLowerCase();
  if (key === 'youtube') return 'YOUTUBE (유튜브)';
  if (key === 'instagram') return 'INSTAGRAM (인스타그램)';
  return platform.toUpperCase();
};

const NoteLines = ({ lines }: { lines: string[] }) => (
  <>
    {lines.map((line) => (
      <div key={line} className="text-[12px] leading-[1.55] text-white/45">
        {line}
      </div>
    ))}
  </>
);

function SummaryCard({ channel: c }: { channel: PerformanceChannel }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#0F0F12] p-5">
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 font-mono text-[10.5px] tracking-[0.1em] text-white/35">
            {c.no}
          </span>
          <div className="min-w-0">
            <h3 className="text-[17px] font-bold leading-tight tracking-[-0.02em] text-ink">
              {c.name}
            </h3>
            <div className="mt-1 font-mono text-[10.5px] leading-snug tracking-[0.06em] text-white/40">
              {platformWithKo(c.platform)} · {c.channelName}
            </div>
          </div>
        </div>
        {c.adFree ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-white/65">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {PERFORMANCE_BASIS.adFreeLabel}
          </span>
        ) : null}
      </div>

      <div className="mt-2.5 break-keep text-[12px] leading-[1.6] text-white/50">
        {[
          c.summary.period,
          ...c.summary.periodNotes.filter((note) => note !== PERFORMANCE_BASIS.adFreeLabel),
        ].join(' · ')}
      </div>

      <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-white/10 pt-4">
        <div>
          <dt className="font-mono text-[10px] tracking-[0.12em] text-white/35">콘텐츠</dt>
          <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-white/90">
            {c.summary.content}
          </dd>
          {c.summary.contentNotes.map((note) => (
            <dd key={note} className="text-[12px] leading-[1.55] text-white/45">
              {note}
            </dd>
          ))}
        </div>
        <div>
          <dt className="font-mono text-[10px] tracking-[0.12em] text-white/35">규모</dt>
          <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-white/90">
            {c.summary.scale}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="font-mono text-[10px] tracking-[0.12em] text-white/35">누적 · 핵심 조회수</dt>
          <dd className="mt-1.5 text-[13.5px] font-bold leading-snug text-ink">
            {c.summary.views}
          </dd>
          {c.summary.viewsNotes.map((note) => (
            <dd key={note} className="text-[12px] leading-[1.55] text-white/45">
              {note}
            </dd>
          ))}
        </div>
        <div className="col-span-2">
          <dt className="font-mono text-[10px] tracking-[0.12em] text-white/35">주요 지표</dt>
          <dd className="mt-2 space-y-1.5">
            {c.summary.metrics.map((metric) => (
              <div
                key={metric}
                className="flex items-start gap-2 break-keep text-[12px] leading-[1.55] text-white/70"
              >
                <span className="mt-[6px] inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{metric}</span>
              </div>
            ))}
          </dd>
        </div>
      </dl>
    </article>
  );
}

function DetailCard({ channel: c }: { channel: PerformanceChannel }) {
  return (
    <article className="flex flex-col rounded-2xl border border-white/10 bg-[#0F0F12] p-5 transition-colors duration-300 hover:border-white/20 md:p-8">
      {/* 카드 머리 — 서비스 카드처럼 큰 인덱스 + 태그, 그 아래 플랫폼 라벨과 채널명 */}
      <div className="flex items-start justify-between gap-3">
        <span className="font-display text-[40px] font-extrabold leading-[0.85] tracking-[-0.05em] text-white/15 md:text-[50px]">
          {c.no}
        </span>

        {c.adFree ? (
          <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.06em] text-white/70">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {PERFORMANCE_BASIS.adFreeLabel}
          </span>
        ) : null}
      </div>

      <div className="mt-4 md:mt-5">
        <div className="font-mono text-[10.5px] tracking-[0.14em] text-white/40">
          {platformWithKo(c.platform)} · {c.channelName}
        </div>
        <h3 className="mt-1.5 text-[24px] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink md:text-[30px]">
          {c.name}
        </h3>
      </div>

      <p className="mt-3.5 break-keep text-[12.5px] leading-relaxed text-white/50">
        {c.kind} · {c.periodLine}
      </p>

      {/* 핵심 수치 3개 */}
      <div className="mt-5 grid grid-cols-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] md:mt-6">
        {c.stats.map((s, idx) => (
          <div
            key={s.label}
            className={`px-2.5 py-3.5 sm:px-5 md:py-5 ${
              idx > 0 ? 'border-l border-white/10' : ''
            }`}
          >
            <div className="font-mono text-[10px] leading-tight tracking-[0.1em] text-white/40">
              {s.label}
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-1 text-ink">
              {s.prefix ? (
                <span className="text-[11px] font-semibold text-white/50">{s.prefix}</span>
              ) : null}
              <span className="font-display text-[20px] font-extrabold leading-none tracking-[-0.04em] tabular-nums sm:text-[28px] md:text-[32px]">
                {s.value}
              </span>
              {s.unit ? (
                <span className="text-[11px] font-semibold text-white/55">{s.unit}</span>
              ) : null}
            </div>
            {s.sub ? (
              <div className="mt-1.5 break-keep text-[11px] leading-snug text-white/40">{s.sub}</div>
            ) : null}
          </div>
        ))}
      </div>

      {/* 상세 지표 */}
      <div className="mt-4 flex-1">
        {c.rowGroups.map((group) => (
          <div key={group.label} className="mt-4 first:mt-0">
            <div className="font-mono text-[10px] tracking-[0.18em] text-white/40">
              <span className="mr-1.5 text-accent">—</span>
              {group.label}
            </div>
            <dl className="mt-2 border-t border-white/10">
              {group.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-3 border-b border-white/10 py-2.5"
                >
                  <dt className="break-keep text-[12px] leading-snug text-white/45">{row.label}</dt>
                  <dd className="text-right text-[13px] font-semibold leading-snug text-white/90 tabular-nums">
                    {row.value}
                    {row.delta ? (
                      <span className="ml-1.5 inline-block whitespace-nowrap font-mono text-[11px] font-medium text-accent">
                        {row.delta}
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {/* 최고/대표 콘텐츠 */}
      {c.highlights && c.highlights.length > 0 ? (
        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
          <div className="font-mono text-[10px] tracking-[0.16em] text-white/40">
            {c.highlightLabel}
          </div>
          <ul className="mt-2.5 space-y-2">
            {c.highlights.map((item) => (
              <li key={item.title} className="flex items-baseline justify-between gap-3">
                <span className="break-keep text-[12.5px] leading-snug text-white/80">
                  {item.title}
                </span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-medium text-ink">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* 보충 설명 */}
      {c.footnote ? (
        <p className="mt-4 border-l-2 border-accent/70 pl-3 break-keep text-[12px] leading-relaxed text-white/60">
          {c.footnote}
        </p>
      ) : null}
    </article>
  );
}

export default function Performance() {
  return (
    <section
      id="performance"
      aria-labelledby="performance-title"
      className="relative border-t border-white/10 bg-base py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <SectionHead
          index="03"
          kicker="PERFORMANCE (성과)"
          title={
            <span id="performance-title">
              광고 없이 만든{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em]">채널 성과</span>
            </span>
          }
          desc="유튜브 3개 채널과 인스타그램 릴스를 직접 운영·제작하며 남긴 기록입니다. 유튜브 3개 채널은 모두 광고 없이 운영했습니다."
          aside={`YOUTUBE (유튜브) ${PERFORMANCE_BASIS.youtube} · INSTAGRAM (인스타그램) ${PERFORMANCE_BASIS.instagram}`}
        />

        {/* 기준일 · 운영 원칙 */}
        <div className="mt-7 flex flex-col gap-1.5 border-y border-white/10 py-3.5 font-mono text-[10.5px] tracking-[0.1em] text-white/45 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2 md:mt-8 md:text-[11px]">
          <span className="inline-flex items-center gap-2 text-white/75">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            기준일
          </span>
          <span>
            유튜브 <span className="text-white/85">{PERFORMANCE_BASIS.youtube}</span> 기준
          </span>
          <span>
            인스타그램 <span className="text-white/85">{PERFORMANCE_BASIS.instagram}</span> 기준
          </span>
          <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
          <span className="text-white/65">광고 없이 운영 — 유튜브 3개 채널</span>
        </div>

        {/* ── 1. 한눈에 보는 성과 요약표 ─────────────────────────────── */}
        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 md:mt-12">
          <div className="font-mono text-[10.5px] tracking-[0.2em] text-white/40 md:text-[11px]">
            <span className="text-white/75">PERFORMANCE TABLE</span> (성과표) — 한눈에 보는 성과표
          </div>
          <div className="font-mono text-[10px] tracking-[0.16em] text-white/35">
            4 CHANNELS (채널 4) · 유튜브 3 · 인스타그램 1
          </div>
        </div>

        {/* 데스크톱: 6열 성과표 */}
        <div className="mt-3 hidden overflow-hidden rounded-2xl border border-white/10 bg-[#0F0F12] lg:block">
          <table className="w-full table-fixed border-collapse text-left align-top">
            <colgroup>
              <col className="w-[17%]" />
              <col className="w-[15%]" />
              <col className="w-[15%]" />
              <col className="w-[11%]" />
              <col className="w-[19%]" />
              <col className="w-[23%]" />
            </colgroup>
            <thead className="bg-white/[0.02]">
              <tr className="border-b border-white/10">
                {[
                  '채널 · 플랫폼',
                  '운영 기간 · 비고',
                  '콘텐츠',
                  '규모',
                  '누적 · 핵심 조회수',
                  '주요 지표',
                ].map((label) => (
                  <th
                    key={label}
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[10.5px] font-normal tracking-[0.1em] text-white/40"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERFORMANCE_CHANNELS.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-white/10 align-top transition-colors last:border-b-0 hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-[10.5px] tracking-[0.08em] text-accent">
                        {c.no}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[16px] font-bold leading-tight tracking-[-0.02em] text-ink">
                          {c.name}
                        </div>
                        <div className="mt-1 font-mono text-[10.5px] leading-[1.5] tracking-[0.06em] text-white/40">
                          {platformWithKo(c.platform)} · {c.channelName}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-5">
                    <div className="text-[13px] font-semibold leading-snug text-white/90">
                      {c.summary.period}
                    </div>
                    <div className="mt-1">
                      <NoteLines lines={c.summary.periodNotes} />
                    </div>
                  </td>

                  <td className="px-5 py-5">
                    <div className="text-[13px] font-semibold leading-snug text-white/90">
                      {c.summary.content}
                    </div>
                    {c.summary.contentNotes.length > 0 ? (
                      <div className="mt-1">
                        <NoteLines lines={c.summary.contentNotes} />
                      </div>
                    ) : null}
                  </td>

                  <td className="px-5 py-5">
                    <div className="text-[13px] font-semibold leading-snug text-white/90">
                      {c.summary.scale}
                    </div>
                  </td>

                  <td className="px-5 py-5">
                    <div className="text-[13.5px] font-bold leading-snug text-ink">
                      {c.summary.views}
                    </div>
                    <div className="mt-1">
                      <NoteLines lines={c.summary.viewsNotes} />
                    </div>
                  </td>

                  <td className="px-5 py-5">
                    <ul className="space-y-1.5">
                      {c.summary.metrics.map((metric) => (
                        <li
                          key={metric}
                          className="flex items-start gap-2 break-keep text-[12px] leading-[1.55] text-white/70"
                        >
                          <span className="mt-[6px] inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 모바일 · 태블릿: 카드 스택 */}
        <div className="mt-3 grid gap-3.5 sm:grid-cols-2 lg:hidden">
          {PERFORMANCE_CHANNELS.map((c) => (
            <SummaryCard key={c.id} channel={c} />
          ))}
        </div>

        <p className="mt-4 break-keep px-1 text-[12px] leading-[1.7] text-white/35">
          YouTube 스튜디오 기준 누적 조회수 · 시청 시간 · 평균 조회율 · 노출 · 클릭률 등은 아래
          채널별 상세 성과에 함께 정리했습니다. (유튜브 {PERFORMANCE_BASIS.youtube} / 인스타그램{' '}
          {PERFORMANCE_BASIS.instagram} 기준)
        </p>

        {/* ── 2. 채널별 상세 성과 카드 ───────────────────────────────── */}
        <div className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/10 pb-3">
            <div className="font-mono text-[10.5px] tracking-[0.2em] text-white/40 md:text-[11px]">
              <span className="text-white/75">CHANNEL DETAIL</span> (채널 상세) — 채널별 상세 성과
            </div>
            <div className="font-mono text-[10px] tracking-[0.16em] text-white/35">01 — 04</div>
          </div>

          <div className="mt-4 grid gap-4 md:gap-5 lg:grid-cols-2">
            {PERFORMANCE_CHANNELS.map((c) => (
              <DetailCard key={c.id} channel={c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
