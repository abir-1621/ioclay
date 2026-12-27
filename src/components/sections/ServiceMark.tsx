/** Geometric variations on one line and one closed loop. */
export function ServiceMark({ kind }: { kind: 'software' | 'automation' | 'support' }) {
  return (
    <svg
      className="service-mark"
      aria-hidden="true"
      viewBox="0 0 84 78"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      {kind === 'software' &&
        [0, 1, 2, 3, 4].map((n) => (
          <path key={n} d="M5 22 42 5 79 22 42 39Z" transform={'translate(0 ' + n * 8 + ')'} />
        ))}
      {kind === 'automation' &&
        [0, 1, 2, 3, 4, 5].map((n) => (
          <ellipse
            key={n}
            cx={24 + 7 * n}
            cy="39"
            rx="17"
            ry="29"
            transform={'rotate(18 ' + (24 + 7 * n) + ' 39)'}
          />
        ))}
      {kind === 'support' &&
        [0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
          <rect
            key={n}
            x="16"
            y="13"
            width="52"
            height="52"
            rx="8"
            transform={'rotate(' + n * 11.25 + ' 42 39)'}
          />
        ))}
    </svg>
  );
}
