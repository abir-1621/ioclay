import paths from './wordmark-paths.json';

/**
 * ioclay wordmark. The "i" carries the flag of a 1 under its dot, the "o" is the narrow oval of a 0,
 * so "io" quietly reads as binary 10. "clay" is Space Grotesk 600 converted to outlines
 * (scripts/generate-wordmark.mjs), so the logo never depends on a web font.
 */
const IO_ACCENT = 'var(--accent-text)';

export function Wordmark({
  className,
  title = 'ioclay',
  mono = false,
}: {
  className?: string;
  title?: string;
  /** Single colour (for print, favicons, OG images) */
  mono?: boolean;
}) {
  const baseline = paths.baseline;
  const xTop = baseline - paths.xHeight - 1.2;
  return (
    <svg
      viewBox="0 26 270 94"
      role="img"
      aria-label={title}
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill={mono ? 'currentColor' : IO_ACCENT}>
        {/* i → 1: dot, stem and a small flag */}
        <circle cx="12.75" cy="34" r="6.4" />
        <path d={`M7 ${xTop} H18.5 V${baseline} H7 Z M7 ${xTop} L0.5 ${xTop + 6.5} V${xTop + 13} L7 ${xTop + 8} Z`} />
        {/* o → 0: a narrow oval */}
        <path
          fillRule="evenodd"
          d={`M47.5 ${73.7 - 26.1} a20 26.1 0 1 0 0.001 0 Z M47.5 ${73.7 - 14.6} a8.5 14.6 0 1 1 -0.001 0 Z`}
        />
      </g>
      <path d={paths.d} transform="translate(-5.6 0)" />
    </svg>
  );
}

/** Square "io" mark for favicons and avatars */
export function Logomark({ className, title = 'ioclay' }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={title} className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="14" fill="#0b0b0a" />
      <g fill="#8fa5ff" transform="translate(11 -7) scale(0.62)">
        <circle cx="12.75" cy="34" r="6.4" />
        <path d="M7 47.6 H18.5 V98.4 H7 Z M7 47.6 L0.5 54.1 V60.6 L7 55.6 Z" />
        <path fillRule="evenodd" d="M47.5 47.6 a20 26.1 0 1 0 0.001 0 Z M47.5 59.1 a8.5 14.6 0 1 1 -0.001 0 Z" />
      </g>
    </svg>
  );
}
