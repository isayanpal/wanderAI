import { useMemo } from "react";

// Topographic rings: free, decorative, generated from a seed so each use is stable.
// No map data, images or network calls involved.

const hashString = (text) => {
  let h = 2166136261;
  for (const ch of text) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const seededRandom = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const W = 600;
const H = 260;
const RINGS = 10;
const STEPS = 90;

function buildContours(seedText) {
  const random = seededRandom(hashString(seedText || "wander"));
  const cx = W * (0.55 + random() * 0.1);
  const cy = H * (0.42 + random() * 0.16);
  const harmonics = [2, 3, 5].map((n) => ({
    n,
    phase: random() * Math.PI * 2,
    amp: 0.05 + random() * 0.05,
  }));

  const rings = Array.from({ length: RINGS }, (_, k) => {
    const base = 14 + k * 16;
    const points = Array.from({ length: STEPS }, (_, i) => {
      const theta = (i / STEPS) * Math.PI * 2;
      const wobble =
        1 +
        harmonics.reduce((sum, h) => sum + h.amp * Math.sin(h.n * theta + h.phase + k * 0.12), 0);
      const r = base * wobble;
      const x = cx + Math.cos(theta) * r * 1.75;
      const y = cy + Math.sin(theta) * r * 0.85;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    return { key: k, d: `${points.join(" ")} Z`, major: k % 3 === 2 };
  });

  return { rings, cx, cy };
}

const fadeMask = {
  left: "linear-gradient(to left, black 35%, transparent 100%)",
  right: "linear-gradient(to right, black 35%, transparent 100%)",
  none: undefined,
};

export default function ContourBackdrop({
  seed,
  className = "",
  fade = "left",
  showCentre = true,
  ringClass = "stroke-wa-hairline",
  majorClass = "stroke-wa-muted-2",
  dotClass = "fill-wa-accent",
}) {
  const { rings, cx, cy } = useMemo(() => buildContours(seed), [seed]);
  const mask = fadeMask[fade];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={mask ? { WebkitMaskImage: mask, maskImage: mask } : undefined}
    >
      {rings.map((ring) => (
        <path
          key={ring.key}
          d={ring.d}
          fill="none"
          strokeWidth="1"
          strokeLinejoin="round"
          className={ring.major ? majorClass : ringClass}
          opacity={ring.major ? 0.45 : 1}
        />
      ))}
      {showCentre && (
        <g>
          <circle cx={cx} cy={cy} r="9" className={dotClass} opacity="0.15" />
          <circle cx={cx} cy={cy} r="3.5" className={dotClass} />
        </g>
      )}
    </svg>
  );
}
