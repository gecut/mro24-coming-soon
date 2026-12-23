// Proportions of the ring in brand/logo.jpg: the stroke is 4.1% of the diameter.
const STROKE = 4.1;
const RADIUS = 50 - STROKE / 2;
// Round caps reach half a stroke past each end; the visible gap is 0.7 stroke.
const GAP = ((1.7 * STROKE) / RADIUS) * (180 / Math.PI);

/** Angles are in degrees, clockwise from 12 o'clock. */
function arc(from: number, to: number) {
  const point = (degrees: number) => {
    const angle = (degrees * Math.PI) / 180;
    const x = 50 + RADIUS * Math.sin(angle);
    const y = 50 - RADIUS * Math.cos(angle);
    return `${x.toFixed(3)} ${y.toFixed(3)}`;
  };
  const large = to - from > 180 ? 1 : 0;
  return `M ${point(from)} A ${RADIUS} ${RADIUS} 0 ${large} 1 ${point(to)}`;
}

/** The O of the logo. Without `segments` it is closed: one unbroken circle. */
export function ORing({ segments }: { segments?: number[] }) {
  const span = 360 / (segments?.length ?? 1);

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="size-full overflow-visible fill-none"
      strokeWidth={STROKE}
      strokeLinecap="round"
    >
      {segments ? (
        segments.map((fill, index) => {
          const from = index * span + GAP / 2;
          const length = span - GAP;
          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: a segment is its day number
            <g key={index}>
              <path d={arc(from, from + length)} className="stroke-track" />
              {fill > 0 && (
                <path
                  d={arc(from, from + length * fill)}
                  className={fill < 1 ? "stroke-gold" : "stroke-foreground"}
                />
              )}
            </g>
          );
        })
      ) : (
        <circle cx="50" cy="50" r={RADIUS} className="stroke-foreground" />
      )}
      {/*
       * A cover in the page colour that retracts clockwise. A mask would be
       * simpler, but Chrome does not repaint while a mask's content animates.
       */}
      <circle
        cx="50"
        cy="50"
        r={RADIUS}
        pathLength={1}
        strokeDasharray="1"
        strokeWidth={STROKE + 1}
        strokeLinecap="butt"
        transform="rotate(-90 50 50)"
        className="invisible animate-ring-draw stroke-background"
      />
    </svg>
  );
}
