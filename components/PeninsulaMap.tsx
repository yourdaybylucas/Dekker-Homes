import { KM, MAP_H, MAP_W, land, towns } from '@/lib/peninsula';

// Service radius around Wiarton, roughly a 30–40 minute drive.
export const RADIUS_KM = 35;

// The water is transparent so the map takes the colour of whatever it sits on.
// `lake` must match that background so the water lines can mask cleanly.
const C = {
  lake: 'var(--color-lake)',
  land: 'var(--color-paper)',
  shore: '#7f95c2',
  ring: '#3b5aa5',
  ink: '#15181d',
  waterText: '#7286b2',
};

// Nautical-chart style water lines: rings echoing the shore, fading outward.
const WATERLINES = [
  { offset: 34, opacity: 0.12 },
  { offset: 22, opacity: 0.18 },
  { offset: 12, opacity: 0.26 },
  { offset: 5, opacity: 0.34 },
];

type Label = { name: keyof typeof towns; dx: number; dy: number; anchor: 'start' | 'end' };
const labels: Label[] = [
  { name: 'Tobermory', dx: 13, dy: 7, anchor: 'start' },
  { name: "Lion's Head", dx: 13, dy: 7, anchor: 'start' },
  { name: 'Sauble Beach', dx: 13, dy: 7, anchor: 'start' },
  { name: 'Southampton', dx: 13, dy: 7, anchor: 'start' },
  { name: 'Owen Sound', dx: -13, dy: 7, anchor: 'end' },
];

export default function PeninsulaMap({
  className,
  preserveAspectRatio = 'xMidYMid meet',
  viewBox = `0 0 ${MAP_W} ${MAP_H}`,
}: {
  className?: string;
  preserveAspectRatio?: string;
  /** Crop the map, e.g. to just the area around Wiarton on small screens. */
  viewBox?: string;
}) {
  const [wx, wy] = towns.Wiarton;
  const bobScale = 0.15; // plumb bob artwork is 140 x 333
  const bobW = 140 * bobScale;
  const bobH = 333 * bobScale;

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      role="img"
      aria-label="Map of the Bruce Peninsula showing Dekker Homes' service area, about 40 minutes around Wiarton"
    >
      {/* Water lines: draw a wide stroke, then mask its middle with lake colour, from the outside in */}
      <g fill="none" strokeLinejoin="round">
        {WATERLINES.map(({ offset, opacity }) => (
          <g key={offset}>
            <path d={land} stroke={C.shore} strokeOpacity={opacity} strokeWidth={offset * 2 + 1.4} />
            <path d={land} stroke={C.lake} strokeWidth={offset * 2 - 1.4} />
          </g>
        ))}
      </g>

      <path d={land} fill={C.land} stroke={C.shore} strokeWidth={1.2} strokeLinejoin="round" />

      <circle
        cx={wx}
        cy={wy}
        r={RADIUS_KM * KM}
        fill="none"
        stroke={C.ring}
        strokeWidth={1.6}
        strokeDasharray="7 7"
        opacity={0.6}
      />

      {/* Water names */}
      <g fill={C.waterText} fontFamily="var(--font-serif)" fontStyle="italic" fontSize={30} letterSpacing={1}>
        <text x={90} y={700}>Lake Huron</text>
        <text x={575} y={200}>Georgian Bay</text>
      </g>
      <text
        transform="translate(318 248) rotate(52)"
        textAnchor="middle"
        fill={C.waterText}
        fontFamily="var(--font-display)"
        fontSize={17}
        fontWeight={600}
        letterSpacing={5}
      >
        BRUCE PENINSULA
      </text>

      {/* Towns */}
      <g fontFamily="var(--font-display)" fontSize={24} fill={C.ink}>
        {labels.map(({ name, dx, dy, anchor }) => {
          const [x, y] = towns[name];
          return (
            <g key={name}>
              <circle cx={x} cy={y} r={5} fill={C.ink} />
              <text x={x + dx} y={y + dy} textAnchor={anchor}>
                {name}
              </text>
            </g>
          );
        })}
      </g>

      {/* Wiarton: the plumb bob from the logo, tip on the town */}
      <g>
        <line x1={wx} y1={wy - bobH - 46} x2={wx} y2={wy - bobH + 2} stroke="#5e7396" strokeWidth={2} />
        <g transform={`translate(${wx - bobW / 2} ${wy - bobH}) scale(${bobScale})`}>
          <path fill="#405b85" d="M55 18V9a15 9 0 0 1 30 0v9Z" />
          <rect fill="#405b85" x="57" y="22" width="26" height="5" rx="1.5" />
          <rect fill="#405b85" x="55" y="30" width="30" height="5" rx="1.5" />
          <path fill="#7489a9" d="M70 38H53Q20 58 0 90h70Z" />
          <path fill="#405b85" d="M70 38h17q33 20 53 52H70Z" />
          <path fill="#7489a9" d="M70 96H0l70 237Z" />
          <path fill="#405b85" d="M70 96h70L70 333Z" />
        </g>
        <text
          x={wx - 20}
          y={wy - 14}
          textAnchor="end"
          fontFamily="var(--font-display)"
          fontSize={30}
          fontWeight={700}
          fill={C.ink}
        >
          Wiarton
        </text>
      </g>
    </svg>
  );
}
