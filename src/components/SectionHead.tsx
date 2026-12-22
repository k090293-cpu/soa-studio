import type { ReactNode } from 'react';

export function SectionLabel({
  index,
  children,
}: {
  index: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.24em] text-white/45 md:text-[11px]">
      <span className="text-white/70">( {index} )</span>
      <span>{children}</span>
    </div>
  );
}

export default function SectionHead({
  index,
  kicker,
  title,
  desc,
  aside,
  className = '',
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  desc?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionLabel index={index}>{kicker}</SectionLabel>
        {aside ? <div className="font-mono text-[10px] tracking-[0.16em] text-white/35">{aside}</div> : null}
      </div>
      <div className="mt-4 flex flex-col gap-4 md:mt-5 md:flex-row md:items-end md:justify-between md:gap-8">
        <h2 className="max-w-[920px] text-balance text-[clamp(1.9rem,4.2vw,3.7rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-ink">
          {title}
        </h2>
        {desc ? (
          <p className="max-w-[320px] shrink-0 text-[12.5px] leading-[1.75] text-white/40 md:text-right">
            {desc}
          </p>
        ) : null}
      </div>
    </div>
  );
}
