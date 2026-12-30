import {
  PERFORMANCE_BASIS,
  PERFORMANCE_CHANNELS,
  type PerformanceChannel,
} from '../data/performance';

/**
 * 채널 성과 섹션 — 성과 요약표 + 채널별 상세 성과.
 *  · 수치는 src/data/performance.ts 의 원문 값만 그대로 출력합니다(임의 추정·수정 없음).
 *  · 기준일: 유튜브 2026.12.26 / 인스타그램 2026.12.29
 */

const platformLabel = (platform: string): string => {
  if (platform === 'YouTube') return '유튜브';
  if (platform === 'Instagram') return '인스타그램';
  return platform;
};

const NoteLines = ({ lines }: { lines: string[] }) => (
  <>
    {lines.map((line) => (
      <div key={line} className="text-[12px] leading-[1.55] text-muted">
        {line}
      </div>
    ))}
  </>
);

function SummaryCard({ channel: c }: { channel: PerformanceChannel }) {
  return (
    <article className="rounded-2xl border border-hair bg-white p-5">
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0">
          <h3 className="text-[17px] font-bold leading-tight tracking-[-0.02em] text-ink">
            {c.name}
          </h3>
          <div className="mt-1 text-[12px] leading-snug text-subtle">
            {platformLabel(c.platform)} · {c.channelName}
          </div>
        </div>
        {c.adFree ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-hair bg-surface px-2.5 py-1 text-[11px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {PERFORMANCE_BASIS.adFreeLabel}
          </span>
        ) : null}
      </div>

      <div className="mt-2.5 break-keep text-[12.5px] leading-[1.6] text-muted">
        {[
          c.summary.period,
          ...c.summary.periodNotes.filter((note) => note !== PERFORMANCE_BASIS.adFreeLabel),
        ].join(' · ')}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-hair pt-4">
        <div>
          <dt className="text-[11.5px] text-subtle">콘텐츠</dt>
          <dd className="mt-1 text-[13px] font-semibold leading-snug text-ink">
            {c.summary.content}
          </dd>
          {c.summary.contentNotes.map((note) => (
            <dd key={note} className="text-[12px] leading-[1.55] text-muted">
              {note}
            </dd>
          ))}
        </div>
        <div>
          <dt className="text-[11.5px] text-subtle">규모</dt>
          <dd className="mt-1 text-[13px] font-semibold leading-snug text-ink">
            {c.summary.scale}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-[11.5px] text-subtle">누적 · 핵심 조회수</dt>
          <dd className="mt-1 text-[13.5px] font-bold leading-snug text-ink">
            {c.summary.views}
          </dd>
          {c.summary.viewsNotes.map((note) => (
            <dd key={note} className="text-[12px] leading-[1.55] text-muted">
              {note}
            </dd>
          ))}
        </div>
        <div className="col-span-2">
          <dt className="text-[11.5px] text-subtle">주요 지표</dt>
          <dd className="mt-2 space-y-1.5">
            {c.summary.metrics.map((metric) => (
              <div
                key={metric}
                className="flex items-start gap-2 break-keep text-[12.5px] leading-[1.55] text-muted"
              >
                <span className="mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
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
    <article className="flex flex-col rounded-2xl border border-hair bg-white p-6 md:p-8">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11.5px] font-semibold tracking-[0.02em] text-accent">
            {c.no}
          </div>
          <div className="mt-2 text-[12.5px] text-subtle">
            {platformLabel(c.platform)} · {c.channelName}
          </div>
          <h3 className="mt-1.5 text-[24px] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink md:text-[28px]">
            {c.name}
          </h3>
        </div>
        {c.adFree ? (
          <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-hair bg-surface px-3 py-1.5 text-[11px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {PERFORMANCE_BASIS.adFreeLabel}
          </span>
        ) : null}
      </div>

      <p className="mt-3 break-keep text-[13px] leading-relaxed text-muted">
        {c.kind} · {c.periodLine}
      </p>

      {/* 핵심 수치 3개 */}
      <div className="mt-5 grid grid-cols-3 overflow-hidden rounded-xl border border-hair bg-surface md:mt-6">
        {c.stats.map((s, idx) => (
          <div
            key={s.label}
            className={`px-2.5 py-3.5 sm:px-4 md:py-5 ${idx > 0 ? 'border-l border-hair' : ''}`}
          >
            <div className="text-[11px] leading-tight text-subtle">{s.label}</div>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-1 text-ink">
              {s.prefix ? (
                <span className="text-[11.5px] font-semibold text-muted">{s.prefix}</span>
              ) : null}
              <span className="text-[18px] font-extrabold leading-none tracking-[-0.035em] tabular-nums sm:text-[26px] md:text-[30px]">
                {s.value}
              </span>
              {s.unit ? (
                <span className="text-[11.5px] font-semibold text-muted">{s.unit}</span>
              ) : null}
            </div>
            {s.sub ? (
              <div className="mt-1.5 break-keep text-[11px] leading-snug text-subtle">{s.sub}</div>
            ) : null}
          </div>
        ))}
      </div>

      {/* 상세 지표 */}
      <div className="mt-5 flex-1">
        {c.rowGroups.map((group) => (
          <div key={group.label} className="mt-5 first:mt-0">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-ink">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              {group.label}
            </div>
            <dl className="mt-2 border-t border-hair">
              {group.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-3 border-b border-hair py-2.5"
                >
                  <dt className="break-keep text-[12.5px] leading-snug text-muted">{row.label}</dt>
                  <dd className="text-right text-[13px] font-semibold leading-snug text-ink tabular-nums">
                    {row.value}
                    {row.delta ? (
                      <span className="ml-1.5 inline-block whitespace-nowrap text-[11.5px] font-semibold text-accent">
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
        <div className="mt-5 rounded-xl bg-surface px-4 py-3.5">
          <div className="text-[11.5px] font-semibold text-subtle">{c.highlightLabel}</div>
          <ul className="mt-2.5 space-y-2">
            {c.highlights.map((item) => (
              <li key={item.title} className="flex items-baseline justify-between gap-3">
                <span className="break-keep text-[12.5px] leading-snug text-ink">
                  {item.title}
                </span>
                <span className="shrink-0 whitespace-nowrap text-[12px] font-semibold text-ink tabular-nums">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* 보충 설명 */}
      {c.footnote ? (
        <p className="mt-4 border-l-2 border-accent pl-3 break-keep text-[12.5px] leading-relaxed text-muted">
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
      className="border-t border-hair bg-surface py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <p className="text-[13px] font-semibold text-accent md:text-[14px]">채널 성과</p>
        <h2
          id="performance-title"
          className="mt-2 break-keep text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.2] tracking-[-0.035em] text-ink"
        >
          광고 없이 만든 채널 성과
        </h2>
        <p className="mt-3 max-w-[640px] break-keep text-[14.5px] leading-[1.7] text-muted md:text-[15.5px]">
          유튜브 3개 채널과 인스타그램 릴스를 직접 운영·제작하며 남긴 기록입니다. 유튜브 3개
          채널은 모두 광고 없이 운영했습니다.
        </p>

        {/* 기준일 · 운영 원칙 */}
        <div className="mt-7 flex flex-col gap-1.5 border-y border-hair py-3.5 text-[12.5px] text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2 md:mt-8">
          <span className="inline-flex items-center gap-2 font-semibold text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            기준일
          </span>
          <span>
            유튜브 <span className="font-semibold text-ink">{PERFORMANCE_BASIS.youtube}</span> 기준
          </span>
          <span>
            인스타그램{' '}
            <span className="font-semibold text-ink">{PERFORMANCE_BASIS.instagram}</span> 기준
          </span>
          <span className="hidden h-3 w-px bg-hair sm:inline-block" />
          <span>{PERFORMANCE_BASIS.adFreeNote}</span>
        </div>

        {/* ── 1. 한눈에 보는 성과 요약표 ─────────────────────────────── */}
        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 md:mt-12">
          <h3 className="text-[16px] font-bold tracking-[-0.02em] text-ink md:text-[17px]">
            한눈에 보는 성과표
          </h3>
          <div className="text-[12px] text-subtle">4개 채널 · 유튜브 3 · 인스타그램 1</div>
        </div>

        {/* 데스크톱: 성과표 */}
        <div className="mt-3 hidden overflow-hidden rounded-2xl border border-hair bg-white lg:block">
          <table className="w-full table-fixed border-collapse text-left align-top">
            <colgroup>
              <col className="w-[17%]" />
              <col className="w-[15%]" />
              <col className="w-[15%]" />
              <col className="w-[11%]" />
              <col className="w-[19%]" />
              <col className="w-[23%]" />
            </colgroup>
            <thead className="bg-surface">
              <tr className="border-b border-hair">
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
                    className="px-5 py-3.5 text-[12px] font-semibold text-muted"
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
                  className="border-b border-hair align-top last:border-b-0"
                >
                  <td className="px-5 py-5">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-[11.5px] font-semibold text-accent">{c.no}</span>
                      <div className="min-w-0">
                        <div className="text-[16px] font-bold leading-tight tracking-[-0.02em] text-ink">
                          {c.name}
                        </div>
                        <div className="mt-1 text-[12px] leading-[1.5] text-subtle">
                          {platformLabel(c.platform)} · {c.channelName}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-5">
                    <div className="text-[13px] font-semibold leading-snug text-ink">
                      {c.summary.period}
                    </div>
                    <div className="mt-1">
                      <NoteLines lines={c.summary.periodNotes} />
                    </div>
                  </td>

                  <td className="px-5 py-5">
                    <div className="text-[13px] font-semibold leading-snug text-ink">
                      {c.summary.content}
                    </div>
                    {c.summary.contentNotes.length > 0 ? (
                      <div className="mt-1">
                        <NoteLines lines={c.summary.contentNotes} />
                      </div>
                    ) : null}
                  </td>

                  <td className="px-5 py-5">
                    <div className="text-[13px] font-semibold leading-snug text-ink">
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
                          className="flex items-start gap-2 break-keep text-[12.5px] leading-[1.55] text-muted"
                        >
                          <span className="mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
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

        {/* 모바일 · 태블릿: 요약 카드 */}
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:hidden">
          {PERFORMANCE_CHANNELS.map((c) => (
            <SummaryCard key={c.id} channel={c} />
          ))}
        </div>

        <p className="mt-4 break-keep px-1 text-[12.5px] leading-[1.7] text-subtle">
          유튜브 스튜디오 기준 누적 조회수 · 시청 시간 · 평균 조회율 · 노출 · 클릭률 등은 아래
          채널별 상세 성과에 함께 정리했습니다. (유튜브 {PERFORMANCE_BASIS.youtube} / 인스타그램{' '}
          {PERFORMANCE_BASIS.instagram} 기준)
        </p>

        {/* ── 2. 채널별 상세 성과 카드 ───────────────────────────────── */}
        <div className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-hair pb-3">
            <h3 className="text-[16px] font-bold tracking-[-0.02em] text-ink md:text-[17px]">
              채널별 상세 성과
            </h3>
            <div className="text-[12px] text-subtle">01 — 04</div>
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
