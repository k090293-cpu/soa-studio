interface AsteriskProps {
  className?: string;
  /** 갈래 수 — 워드마크 8, 섹션 제목 7 */
  spokes?: number;
  /** 지정하면 의미 있는 아이콘으로 읽힙니다 (없으면 장식용 aria-hidden) */
  title?: string;
}

/**
 * Soa Studio 시그니처 모티프 — 둥글고 도톰한 레드 애스터리스크.
 * currentColor 를 따르므로 `text-accent` 등으로 색을 지정합니다.
 */
export default function Asterisk({ className, spokes = 8, title }: AsteriskProps) {
  const step = 360 / spokes;
  const arms = Array.from({ length: spokes }, (_, index) => index * step);

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {arms.map((angle) => (
        <rect
          key={angle}
          x="43"
          y="4"
          width="14"
          height="48"
          rx="7"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="9.5" />
    </svg>
  );
}
