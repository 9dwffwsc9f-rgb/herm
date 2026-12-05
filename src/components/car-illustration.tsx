import { useId } from "react";
import type { BodyType } from "@/lib/fleet";

type Shape = {
  /** Obere Karosserielinie, vom Heck (unten) bis zur Front (unten) */
  outline: string;
  rearX: number;
  frontX: number;
  rearWheel: number;
  frontWheel: number;
  wheelY: number;
  wheelR: number;
  sillY: number;
  glass: string[];
  /** Türfugen und Säulen als x-Position bzw. Pfad */
  seams: string[];
  headlight: string;
  taillight: string;
  handles: [number, number][];
  /** Außenspiegel, Position der oberen linken Ecke */
  mirror: [number, number];
};

const shapes: Record<BodyType, Shape> = {
  kompakt: {
    outline:
      "M 55 164 L 52 134 Q 50 108 60 96 L 80 58 Q 90 40 116 39 L 240 38 Q 274 39 300 55 L 350 93 Q 412 97 442 110 Q 464 119 466 142 L 466 164",
    rearX: 55,
    frontX: 466,
    rearWheel: 135,
    frontWheel: 390,
    wheelY: 148,
    wheelR: 34,
    sillY: 164,
    glass: [
      "M 92 90 L 106 60 Q 110 51 122 51 L 200 50 L 200 90 Z",
      "M 210 50 L 242 49 Q 268 50 288 62 L 324 90 L 210 90 Z",
    ],
    seams: [
      "M 205 52 L 205 158",
      "M 328 94 Q 320 126 326 158",
      "M 66 112 Q 250 104 440 116",
    ],
    headlight: "M 436 111 Q 458 118 463 134 L 446 130 Q 440 120 436 111 Z",
    taillight: "M 57 104 Q 53 116 54 130 L 64 128 L 68 100 Z",
    handles: [
      [176, 102],
      [292, 102],
    ],
    mirror: [322, 86],
  },
  limousine: {
    outline:
      "M 30 164 L 27 136 Q 25 104 44 97 L 96 91 Q 110 89 122 80 L 160 54 Q 178 42 204 41 L 262 40 Q 296 41 322 56 L 374 93 Q 440 97 470 110 Q 492 119 493 142 L 493 164",
    rearX: 30,
    frontX: 493,
    rearWheel: 118,
    frontWheel: 398,
    wheelY: 148,
    wheelR: 34,
    sillY: 164,
    glass: [
      "M 138 90 L 170 60 Q 178 52 192 52 L 238 51 L 238 90 Z",
      "M 248 51 L 264 50 Q 290 51 310 63 L 348 90 L 248 90 Z",
    ],
    seams: [
      "M 243 53 L 243 158",
      "M 352 94 Q 344 126 350 158",
      "M 40 112 Q 260 104 468 116",
    ],
    headlight: "M 464 111 Q 486 118 490 134 L 474 130 Q 468 120 464 111 Z",
    taillight: "M 31 106 Q 27 116 28 128 L 46 125 L 48 101 Z",
    handles: [
      [214, 102],
      [318, 102],
    ],
    mirror: [346, 86],
  },
  coupe: {
    outline:
      "M 40 164 L 37 136 Q 35 106 54 99 L 110 93 Q 126 91 140 80 L 184 54 Q 202 43 228 42 L 272 42 Q 304 43 328 58 L 376 94 Q 440 98 468 110 Q 490 119 491 142 L 491 164",
    rearX: 40,
    frontX: 491,
    rearWheel: 126,
    frontWheel: 400,
    wheelY: 147,
    wheelR: 35,
    sillY: 164,
    glass: [
      "M 160 91 L 194 62 Q 202 54 216 54 L 232 54 L 232 91 Z",
      "M 242 54 L 270 53 Q 294 54 312 65 L 350 91 L 242 91 Z",
    ],
    seams: [
      "M 237 56 L 237 158",
      "M 354 95 Q 346 126 352 158",
      "M 50 114 Q 262 106 466 118",
    ],
    headlight: "M 462 107 Q 484 114 488 130 L 472 126 Q 466 116 462 107 Z",
    taillight: "M 41 106 Q 37 116 38 128 L 56 125 L 58 101 Z",
    handles: [[318, 102]],
    mirror: [346, 86],
  },
};

type Variant = "solid" | "line";

/**
 * Seitenansicht je Karosserieform.
 * "solid": silbernes Fahrzeug für Karten und Listen.
 * "line": reine Strichzeichnung in der aktuellen Textfarbe.
 */
export function CarIllustration({
  body,
  variant = "solid",
  className,
  title,
}: {
  body: BodyType;
  variant?: Variant;
  className?: string;
  title?: string;
}) {
  const id = useId();
  const shape = shapes[body];
  const arch = shape.wheelR + 6;
  const wheels = [shape.rearWheel, shape.frontWheel];

  const bodyPath = [
    shape.outline,
    `L ${shape.frontWheel + arch} ${shape.sillY}`,
    `A ${arch} ${arch} 0 0 0 ${shape.frontWheel - arch} ${shape.sillY}`,
    `L ${shape.rearWheel + arch} ${shape.sillY}`,
    `A ${arch} ${arch} 0 0 0 ${shape.rearWheel - arch} ${shape.sillY}`,
    "Z",
  ].join(" ");

  const svgProps = {
    viewBox: "0 0 520 200",
    className,
    role: title ? "img" : undefined,
    "aria-label": title,
    "aria-hidden": title ? undefined : true,
  } as const;

  if (variant === "line") {
    return (
      <svg
        {...svgProps}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g vectorEffect="non-scaling-stroke">
          <path d={bodyPath} vectorEffect="non-scaling-stroke" />
          {[
            ...shape.glass,
            ...shape.seams,
            shape.headlight,
            shape.taillight,
          ].map((d) => (
            <path key={d} d={d} vectorEffect="non-scaling-stroke" />
          ))}
          {wheels.map((x) => (
            <g key={x}>
              <circle
                cx={x}
                cy={shape.wheelY}
                r={shape.wheelR}
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={x}
                cy={shape.wheelY}
                r={shape.wheelR * 0.62}
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={x}
                cy={shape.wheelY}
                r={shape.wheelR * 0.14}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
          <path
            d={`M 0 ${shape.wheelY + shape.wheelR} H 520`}
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    );
  }

  const seam = "rgb(17 17 17 / 0.3)";

  return (
    <svg {...svgProps}>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d={bodyPath} />
        </clipPath>
        <linearGradient id={`${id}-paint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f7f8" />
          <stop offset="0.55" stopColor="#dfe2e5" />
          <stop offset="1" stopColor="#b9bec3" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a5057" />
          <stop offset="1" stopColor="#1c1f23" />
        </linearGradient>
        <filter id={`${id}-blur`} x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Schatten am Boden */}
      <ellipse
        cx={(shape.rearX + shape.frontX) / 2}
        cy={shape.wheelY + shape.wheelR}
        rx={(shape.frontX - shape.rearX) / 2 - 6}
        ry="5"
        fill="rgb(17 17 17 / 0.35)"
        filter={`url(#${id}-blur)`}
      />

      {/* Karosserie */}
      <path d={bodyPath} fill={`url(#${id}-paint)`} />
      <g clipPath={`url(#${id}-body)`}>
        <rect
          x="0"
          y={shape.sillY - 9}
          width="520"
          height="12"
          fill="#2b2e31"
        />
      </g>
      <path
        d={bodyPath}
        fill="none"
        stroke="rgb(17 17 17 / 0.55)"
        strokeWidth="1.25"
      />

      {/* Fenster */}
      {shape.glass.map((d) => (
        <path key={d} d={d} fill={`url(#${id}-glass)`} />
      ))}

      {/* Fugen, Griffe, Spiegel, Leuchten */}
      {shape.seams.map((d) => (
        <path key={d} d={d} stroke={seam} strokeWidth="1" fill="none" />
      ))}
      {shape.handles.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="16"
          height="3"
          rx="1.5"
          fill={seam}
        />
      ))}
      <rect
        x={shape.mirror[0]}
        y={shape.mirror[1]}
        width="15"
        height="9"
        rx="3"
        fill="#2b2e31"
      />
      <path
        d={shape.headlight}
        fill="#fff"
        stroke="rgb(17 17 17 / 0.5)"
        strokeWidth="1"
      />
      <path d={shape.taillight} fill="#a3241c" />

      {/* Räder */}
      {wheels.map((x) => (
        <g key={x}>
          <circle cx={x} cy={shape.wheelY} r={shape.wheelR} fill="#151515" />
          <circle
            cx={x}
            cy={shape.wheelY}
            r={shape.wheelR * 0.66}
            fill="#c9cdd1"
          />
          <circle
            cx={x}
            cy={shape.wheelY}
            r={shape.wheelR * 0.56}
            fill="#3a3d40"
          />
          {[0, 36, 72, 108, 144].map((angle) => (
            <rect
              key={angle}
              x={x - shape.wheelR * 0.6}
              y={shape.wheelY - 1.6}
              width={shape.wheelR * 1.2}
              height="3.2"
              fill="#c9cdd1"
              transform={`rotate(${angle} ${x} ${shape.wheelY})`}
            />
          ))}
          <circle
            cx={x}
            cy={shape.wheelY}
            r={shape.wheelR * 0.17}
            fill="#c9cdd1"
          />
          <circle
            cx={x}
            cy={shape.wheelY}
            r={shape.wheelR * 0.07}
            fill="#3a3d40"
          />
        </g>
      ))}
    </svg>
  );
}
