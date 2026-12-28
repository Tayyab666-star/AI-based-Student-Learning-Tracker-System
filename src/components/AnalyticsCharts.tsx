import React, { useState } from 'react';
import { DailyLogEntry } from '../types';

interface DailyChartProps {
  logs: DailyLogEntry[];
  onLoadSample: () => void;
}

export const DailyImprovementChart: React.FC<DailyChartProps> = ({ logs, onLoadSample }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const recent = logs.slice(-12);

  if (recent.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 px-6 py-10 text-center">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
          No daily study check-ins recorded yet
        </p>
        <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
          Log your study minutes and confidence score on the right to see your daily consistency and learning curve take shape.
        </p>
        <button
          type="button"
          onClick={onLoadSample}
          className="mt-4 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
        >
          Load Sample Progress
        </button>
      </div>
    );
  }

  const width = 640;
  const height = 210;
  const padL = 40;
  const padR = 32;
  const padT = 22;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const maxMin = Math.max(120, ...recent.map((r) => r.minutes));
  const stepX = innerW / recent.length;
  const barW = Math.min(34, Math.max(14, stepX * 0.56));

  const points = recent.map((r, i) => {
    const cx = padL + i * stepX + stepX / 2;
    const barH = Math.max(4, (r.minutes / maxMin) * innerH);
    const barY = height - padB - barH;
    const confY = height - padB - (r.confidence / 5) * innerH;
    return { ...r, cx, barH, barY, confY };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.cx} ${p.confY}`).join(' ');
  const active = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-indigo-600 dark:bg-indigo-400" />
            Study Minutes
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            Confidence (1–5)
          </span>
        </div>
        {active ? (
          <span className="font-mono tabular-nums text-slate-800 dark:text-slate-200">
            {active.date} · {active.minutes}m · {active.confidence}/5 confidence
          </span>
        ) : (
          <span className="text-slate-500 dark:text-slate-400">Hover any day for details</span>
        )}
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[440px] max-h-[225px]" role="img" aria-label="Daily study minutes and confidence trend chart">
          {/* Horizontal grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const y = height - padB - frac * innerH;
            const minLabel = Math.round(maxMin * frac);
            return (
              <g key={frac}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  className="stroke-slate-200 dark:stroke-slate-700/80"
                  strokeDasharray={frac === 0 ? undefined : '3 3'}
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {minLabel}
                </text>
              </g>
            );
          })}

          {/* Right axis labels for Confidence */}
          {[1, 3, 5].map((c) => {
            const y = height - padB - (c / 5) * innerH;
            return (
              <text
                key={c}
                x={width - padR + 8}
                y={y + 4}
                textAnchor="start"
                className="fill-emerald-700 dark:fill-emerald-400 text-[10px]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {c}/5
              </text>
            );
          })}

          {/* Bars */}
          {points.map((p, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <g
                key={p.date}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Invisible wider hit zone */}
                <rect x={padL + i * stepX} y={padT} width={stepX} height={innerH + padB} fill="transparent" />
                <rect
                  x={p.cx - barW / 2}
                  y={p.barY}
                  width={barW}
                  height={p.barH}
                  rx={4}
                  className={
                    isHovered
                      ? 'fill-indigo-700 dark:fill-indigo-300 transition-colors duration-150'
                      : 'fill-indigo-600/80 dark:fill-indigo-400/80 transition-colors duration-150'
                  }
                />
                <text
                  x={p.cx}
                  y={p.barY - 6}
                  textAnchor="middle"
                  className="fill-slate-700 dark:fill-slate-300 text-[10px]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {p.minutes}m
                </text>
                <text
                  x={p.cx}
                  y={height - 12}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {p.date.slice(5)}
                </text>
              </g>
            );
          })}

          {/* Confidence trend line */}
          {points.length > 1 && (
            <path
              d={linePath}
              fill="none"
              className="stroke-emerald-600 dark:stroke-emerald-400"
              strokeWidth={2.25}
              strokeLinejoin="round"
              strokeLinecap="round"
              pointerEvents="none"
            />
          )}

          {points.map((p, i) => (
            <circle
              key={`dot-${p.date}`}
              cx={p.cx}
              cy={p.confY}
              r={hoveredIdx === i ? 5.5 : 3.75}
              className="fill-emerald-600 dark:fill-emerald-400 stroke-white dark:stroke-[#131B2E]"
              strokeWidth={2}
              pointerEvents="none"
            />
          ))}
        </svg>
      </div>
    </div>
  );
};
