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
  kleinwagen: {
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
  kombi: {
    outline:
      "M 30 164 L 27 134 Q 25 106 36 94 L 60 54 Q 70 41 94 40 L 262 40 Q 296 41 322 56 L 374 93 Q 440 97 470 110 Q 492 119 493 142 L 493 164",
    rearX: 30,
    frontX: 493,
    rearWheel: 118,
    frontWheel: 398,
    wheelY: 148,
    wheelR: 34,
    sillY: 164,
    glass: [
      "M 70 90 L 86 60 Q 90 52 102 52 L 140 51 L 140 90 Z",
      "M 150 51 L 238 51 L 238 90 L 150 90 Z",
      "M 248 51 L 264 50 Q 290 51 310 63 L 348 90 L 248 90 Z",
    ],
    seams: [
      "M 145 53 L 145 126",
      "M 243 53 L 243 158",
      "M 352 94 Q 344 126 350 158",
      "M 40 112 Q 260 104 468 116",
    ],
    headlight: "M 464 111 Q 486 118 490 134 L 474 130 Q 468 120 464 111 Z",
    taillight: "M 33 102 Q 28 116 29 130 L 40 128 L 44 98 Z",
    handles: [
      [214, 102],
      [318, 102],
    ],
    mirror: [346, 86],
  },
  suv: {
    outline:
      "M 34 160 L 31 120 Q 29 92 40 80 L 60 36 Q 68 20 94 19 L 256 18 Q 290 19 314 36 L 362 80 Q 430 84 462 96 Q 488 106 490 132 L 490 160",
    rearX: 34,
    frontX: 490,
    rearWheel: 124,
    frontWheel: 396,
    wheelY: 145,
    wheelR: 37,
    sillY: 160,
    glass: [
      "M 70 77 L 86 40 Q 90 31 102 31 L 146 30 L 146 77 Z",
      "M 156 30 L 234 30 L 234 77 L 156 77 Z",
      "M 244 30 L 258 29 Q 284 30 302 44 L 338 77 L 244 77 Z",
    ],
    seams: [
      "M 151 32 L 151 118",
      "M 239 32 L 239 154",
      "M 342 81 Q 334 118 340 154",
      "M 44 100 Q 260 92 462 104",
    ],
    headlight: "M 456 98 Q 482 105 487 122 L 468 119 Q 462 108 456 98 Z",
    taillight: "M 37 88 Q 32 104 33 120 L 44 118 L 48 84 Z",
    handles: [
      [210, 89],
      [310, 89],
    ],
    mirror: [336, 73],
  },
  transporter: {
    outline:
      "M 24 164 L 22 30 Q 22 10 44 9 L 330 8 Q 360 8 380 28 L 438 92 Q 474 98 486 110 Q 495 120 495 142 L 495 164",
    rearX: 24,
    frontX: 495,
    rearWheel: 116,
    frontWheel: 404,
    wheelY: 150,
    wheelR: 32,
    sillY: 164,
    glass: [
      "M 42 34 Q 42 24 52 24 L 132 24 L 132 88 L 42 88 Z",
      "M 142 24 L 228 24 L 228 88 L 142 88 Z",
      "M 238 24 L 316 24 L 316 88 L 238 88 Z",
      "M 330 24 L 346 24 Q 362 24 372 35 L 420 88 L 330 88 Z",
    ],
    seams: [
      "M 137 14 L 137 158",
      "M 323 12 L 323 158",
      "M 432 94 Q 424 126 430 158",
    ],
    headlight: "M 476 104 Q 490 112 492 130 L 478 128 Q 476 116 476 104 Z",
    taillight: "M 23 92 L 23 126 L 32 126 L 32 92 Z",
    handles: [
      [296, 102],
      [398, 104],
    ],
    mirror: [420, 80],
  },
};

/** Helle Lacke bekommen dunkle Fugen, dunkle Lacke helle. */
function isLight(hex: string) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

export function CarIllustration({
  body,
  color,
  className,
  title,
}: {
  body: BodyType;
  color: string;
  className?: string;
  title?: string;
}) {
  const id = useId();
  const shape = shapes[body];
  const arch = shape.wheelR + 6;
  const light = isLight(color);
  const seam = light ? "rgb(11 31 24 / 0.22)" : "rgb(255 255 255 / 0.2)";

  const bodyPath = [
    shape.outline,
    `L ${shape.frontWheel + arch} ${shape.sillY}`,
    `A ${arch} ${arch} 0 0 0 ${shape.frontWheel - arch} ${shape.sillY}`,
    `L ${shape.rearWheel + arch} ${shape.sillY}`,
    `A ${arch} ${arch} 0 0 0 ${shape.rearWheel - arch} ${shape.sillY}`,
    "Z",
  ].join(" ");

  return (
    <svg
      viewBox="0 0 520 200"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <clipPath id={`${id}-body`}>
          <path d={bodyPath} />
        </clipPath>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d3a31" />
          <stop offset="1" stopColor="#0a1c16" />
        </linearGradient>
      </defs>

      {/* Schatten am Boden */}
      <ellipse
        cx={(shape.rearX + shape.frontX) / 2}
        cy={shape.wheelY + shape.wheelR + 2}
        rx={(shape.frontX - shape.rearX) / 2 + 6}
        ry="7"
        fill="rgb(6 21 15 / 0.16)"
      />

      {/* Karosserie */}
      <path d={bodyPath} fill={color} />
      <g clipPath={`url(#${id}-body)`}>
        <rect
          x="0"
          y={shape.sillY - 26}
          width="520"
          height="40"
          fill="rgb(6 21 15 / 0.14)"
        />
        <rect
          x="0"
          y={shape.sillY - 8}
          width="520"
          height="12"
          fill="rgb(6 21 15 / 0.35)"
        />
      </g>
      <path
        d={bodyPath}
        fill="none"
        stroke={light ? "rgb(11 31 24 / 0.2)" : "rgb(255 255 255 / 0.08)"}
        strokeWidth="1.5"
      />

      {/* Fenster */}
      {shape.glass.map((d) => (
        <path key={d} d={d} fill={`url(#${id}-glass)`} />
      ))}

      {/* Fugen, Griffe, Leuchten */}
      {shape.seams.map((d) => (
        <path
          key={d}
          d={d}
          stroke={seam}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      ))}
      {shape.handles.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="18"
          height="4"
          rx="2"
          fill={seam}
        />
      ))}
      <rect
        x={shape.mirror[0]}
        y={shape.mirror[1]}
        width="16"
        height="10"
        rx="4"
        fill={color}
        stroke="rgb(11 31 24 / 0.35)"
        strokeWidth="1.5"
      />
      <path
        d={shape.headlight}
        fill="#fff7d6"
        stroke="rgb(11 31 24 / 0.25)"
        strokeWidth="1"
      />
      <path d={shape.taillight} fill="#e5484d" />

      {/* Räder */}
      {[shape.rearWheel, shape.frontWheel].map((x) => (
        <g key={x}>
          <circle cx={x} cy={shape.wheelY} r={shape.wheelR} fill="#101816" />
          <circle
            cx={x}
            cy={shape.wheelY}
            r={shape.wheelR * 0.62}
            fill="#c9d1cd"
          />
          <circle
            cx={x}
            cy={shape.wheelY}
            r={shape.wheelR * 0.5}
            fill="#8b9792"
          />
          {[0, 72, 144, 216, 288].map((angle) => (
            <rect
              key={angle}
              x={x - 2.5}
              y={shape.wheelY - shape.wheelR * 0.58}
              width="5"
              height={shape.wheelR * 0.58}
              rx="2"
              fill="#dfe5e2"
              transform={`rotate(${angle} ${x} ${shape.wheelY})`}
            />
          ))}
          <circle
            cx={x}
            cy={shape.wheelY}
            r={shape.wheelR * 0.16}
            fill="#dfe5e2"
          />
        </g>
      ))}
    </svg>
  );
}
