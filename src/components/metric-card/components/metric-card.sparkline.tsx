'use client';

interface SparklineProps {
  data: number[];
  color: string;
  gradientId: string;
}

export function Sparkline({ data, color, gradientId }: SparklineProps) {
  if (data.length < 2) return null;

  const W = 100;
  const H = 32;
  const PAD = 2;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const px = (i: number) => ((i / (data.length - 1)) * W).toFixed(2);
  const py = (v: number) =>
    (H - PAD - ((v - min) / range) * (H - PAD * 2)).toFixed(2);

  const coords = data.map((v, i) => [px(i), py(v)] as const);
  const pts = coords.map(([x, y]) => `${x},${y}`).join(" ");
  const lineD = coords
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
  const areaD = `${lineD} L ${W} ${H} L 0 ${H} Z`;

  return (
    <svg
      width="100%"
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.25} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${gradientId})`} />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
