import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";
import { buildDayRoute, ISO, toScreen } from "../lib/routeGeo";

const LINE_DURATION = 1.1;
const GRID_STEPS = 6;

// Map-pin icon: the Lucide "map-pin" teardrop (ISC licence), drawn on a 24x24 grid.
// Its tip sits at (12, 22) and its hole is centred at (12, 10).
const PIN_PATH =
  "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0";
const PIN_TIP = { x: 12, y: 22 };
const PIN_HOLE = { x: 12, y: 10, r: 4.6 };
const PIN_SCALE = 1.7;
const PIN_SCALE_ACTIVE = 2;
const PIN_HALF_W = 8 * PIN_SCALE; // body half-width on screen
const PIN_HOLE_RISE = (PIN_TIP.y - PIN_HOLE.y) * PIN_SCALE; // tip to hole centre, on screen
const PIN_HEIGHT = 20 * PIN_SCALE;
const LABEL_GAP = 7;
const LABEL_CHAR_W = 5.1;
const LABEL_MAX_CHARS = 26;
const LABEL_H = 12;
const EDGE = 8;

const shorten = (name) => {
  const text = String(name ?? "");
  return text.length > LABEL_MAX_CHARS ? `${text.slice(0, LABEL_MAX_CHARS - 1)}\u2026` : text;
};

const overlaps = (a, b) =>
  a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;

// Puts each label beside its pin head, trying right, left, then above/below,
// and taking the first spot that stays inside the plate view and clear of other labels and pins.
function layoutLabels(pins) {
  const heads = pins.map((p) => ({
    cx: p.x,
    cy: p.y - PIN_HOLE_RISE,
    x0: p.x - PIN_HALF_W - 3,
    x1: p.x + PIN_HALF_W + 3,
    y0: p.y - PIN_HEIGHT - 3,
    y1: p.y + 6,
  }));
  const placed = [];
  const labels = new Map();

  pins.forEach((pin, i) => {
    const text = shorten(pin.name);
    const width = text.length * LABEL_CHAR_W;
    const { cx, cy } = heads[i];
    const candidates = [
      { side: "right", dy: 0 },
      { side: "left", dy: 0 },
      { side: "right", dy: -(PIN_HALF_W + 8) },
      { side: "left", dy: -(PIN_HALF_W + 8) },
      { side: "right", dy: PIN_HALF_W + 8 },
      { side: "left", dy: PIN_HALF_W + 8 },
    ];
    const build = ({ side, dy }) => {
      const x = side === "right" ? cx + PIN_HALF_W + LABEL_GAP : cx - PIN_HALF_W - LABEL_GAP;
      const y = cy + dy;
      const x0 = side === "right" ? x : x - width;
      return {
        text,
        x,
        y,
        anchor: side === "right" ? "start" : "end",
        x0,
        x1: x0 + width,
        y0: y - LABEL_H / 2,
        y1: y + LABEL_H / 2,
      };
    };
    const fits = (rect) =>
      rect.x0 >= EDGE &&
      rect.x1 <= ISO.width - EDGE &&
      !placed.some((other) => overlaps(rect, other)) &&
      !heads.some((head, j) => j !== i && overlaps(rect, head));

    const options = candidates.map(build);
    const chosen =
      options.find(fits) ??
      options.find((r) => r.x0 >= EDGE && r.x1 <= ISO.width - EDGE) ??
      options[0];
    placed.push(chosen);
    labels.set(pin.index, chosen);
  });

  return labels;
}

const point = ({ x, y }) => `${x},${y}`;
const polygon = (...pts) => pts.map(point).join(" ");

// Plate corners in screen space
const top = toScreen(0, 0);
const right = toScreen(1, 0);
const bottom = toScreen(1, 1);
const left = toScreen(0, 1);
const lift = (p, dy) => ({ x: p.x, y: p.y + dy });

const gridLines = Array.from({ length: GRID_STEPS - 1 }, (_, i) => {
  const t = (i + 1) / GRID_STEPS;
  return {
    key: t,
    alongU: [toScreen(t, 0), toScreen(t, 1)],
    alongV: [toScreen(0, t), toScreen(1, t)],
  };
});

export default function DayRouteMap({
  places,
  dayLabel,
  fallbackLabel,
  activeIndex,
  onActiveChange,
}) {
  const reduceMotion = useReducedMotion();
  const route = useMemo(
    () => buildDayRoute(places, fallbackLabel),
    [places, fallbackLabel]
  );

  const { pins, hasRoute, url } = route;
  const path = pins.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(" ");
  const labels = useMemo(() => layoutLabels(pins), [pins]);
  const activePin = pins.find((p) => p.index === activeIndex);
  // Back to front, so pins nearer the viewer overlap the ones behind
  const drawOrder = pins.map((pin, order) => ({ pin, order })).sort((a, b) => a.pin.y - b.pin.y);

  const map = (
    <>
      <svg
        viewBox={`0 0 ${ISO.width} ${ISO.height}`}
        className="block w-full h-auto"
        role="img"
        aria-label={`${dayLabel} route preview`}
      >
        <rect width={ISO.width} height={ISO.height} className="fill-wa-surface" />

        {/* ground shadow */}
        <polygon
          points={polygon(lift(left, 22), lift(bottom, 22), lift(right, 22), lift(bottom, 36))}
          className="fill-wa-ink"
          opacity="0.06"
        />

        {/* plate sides */}
        <polygon
          points={polygon(left, bottom, lift(bottom, ISO.thickness), lift(left, ISO.thickness))}
          className="fill-wa-hairline"
        />
        <polygon
          points={polygon(bottom, right, lift(right, ISO.thickness), lift(bottom, ISO.thickness))}
          className="fill-wa-muted-2"
          opacity="0.55"
        />

        {/* plate top */}
        <polygon
          points={polygon(top, right, bottom, left)}
          className="fill-wa-bg stroke-wa-hairline"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {gridLines.map(({ key, alongU, alongV }) => (
          <g key={key} className="stroke-wa-hairline" strokeWidth="1" opacity="0.8">
            <line x1={alongU[0].x} y1={alongU[0].y} x2={alongU[1].x} y2={alongU[1].y} />
            <line x1={alongV[0].x} y1={alongV[0].y} x2={alongV[1].x} y2={alongV[1].y} />
          </g>
        ))}

        {hasRoute ? (
          <>
            <motion.path
              d={path}
              fill="none"
              className="stroke-wa-accent"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduceMotion ? 0 : LINE_DURATION, ease: "easeInOut" }}
            />
            {drawOrder.map(({ pin, order }) => {
              const isActive = pin.index === activeIndex;
              const scale = isActive ? PIN_SCALE_ACTIVE : PIN_SCALE;
              const label = labels.get(pin.index);
              const digits = String(pin.index + 1);
              return (
                <motion.g
                  key={pin.index}
                  initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : (LINE_DURATION * order) / pins.length,
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                  onMouseEnter={() => onActiveChange(pin.index)}
                  onMouseLeave={() => onActiveChange(null)}
                >
                  <title>{pin.name}</title>
                  <ellipse
                    cx={pin.x}
                    cy={pin.y}
                    rx={isActive ? 10 : 8}
                    ry={isActive ? 5 : 4}
                    className="fill-wa-ink transition-all duration-200"
                    opacity="0.2"
                  />
                  <g
                    style={{
                      transform: `translate(${pin.x}px, ${pin.y}px) scale(${scale}) translate(${-PIN_TIP.x}px, ${-PIN_TIP.y}px)`,
                      transition: "transform 200ms ease-out",
                    }}
                  >
                    <path
                      d={PIN_PATH}
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      className={`transition-colors duration-200 stroke-wa-bg ${
                        isActive ? "fill-wa-ink" : "fill-wa-accent"
                      }`}
                    />
                    <circle cx={PIN_HOLE.x} cy={PIN_HOLE.y} r={PIN_HOLE.r} className="fill-wa-bg" />
                    <text
                      x={PIN_HOLE.x}
                      y={PIN_HOLE.y + 0.2}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={digits.length > 1 ? 5 : 6.4}
                      fontWeight="800"
                      className="fill-wa-ink"
                      style={{ pointerEvents: "none" }}
                    >
                      {digits}
                    </text>
                  </g>
                  {label && (
                    <text
                      x={label.x}
                      y={label.y}
                      textAnchor={label.anchor}
                      dominantBaseline="central"
                      fontSize="9"
                      fontWeight={isActive ? 700 : 600}
                      className={`stroke-wa-bg ${isActive ? "fill-wa-accent" : "fill-wa-ink"}`}
                      strokeWidth="3"
                      strokeLinejoin="round"
                      paintOrder="stroke"
                      style={{ pointerEvents: "none" }}
                    >
                      {label.text}
                    </text>
                  )}
                </motion.g>
              );
            })}
          </>
        ) : (
          <text
            x={ISO.originX}
            y={(top.y + bottom.y) / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="13"
            className="fill-wa-muted"
          >
            Route preview unavailable
          </text>
        )}
      </svg>

      <div className="flex items-center gap-3 border-t border-wa-hairline bg-wa-bg px-4 py-3 text-[13px]">
        <span className="truncate text-wa-muted">
          {activePin ? activePin.name : `${dayLabel} route`}
        </span>
      </div>
    </>
  );

  const frame = "block overflow-hidden rounded-[3px] border border-wa-hairline";

  if (!url) return <div className={frame}>{map}</div>;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${dayLabel} area in Google Maps`}
      className={`${frame} transition-colors hover:border-wa-muted-2`}
    >
      {map}
    </a>
  );
}
