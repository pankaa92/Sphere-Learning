import React from 'react';
import type { Template2DProps } from './NeuralNetwork2D';
import { useTheme } from '../../contexts/ThemeContext';

export function MathProcess2D({
  visualData,
  isPlaying,
  speed,
  restartKey,
  reducedMotion,
  selectedNodeId,
  onSelectNode,
}: Template2DProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const nodes = visualData.nodes ?? [
    { id: 'c1', label: 'Circle 1 (Sat A)', sublabel: 'r1 = c · Δt1', role: 'satellite', x: 290, y: 190 },
    { id: 'c2', label: 'Circle 2 (Sat B)', sublabel: 'r2 = c · Δt2', role: 'satellite', x: 470, y: 175 },
    { id: 'c3', label: 'Circle 3 (Sat C)', sublabel: 'r3 = c · Δt3', role: 'satellite', x: 385, y: 315 },
    { id: 'fix', label: 'Exact Intersection', sublabel: '(x, y, z, t)', role: 'output', x: 390, y: 230 },
  ];

  const isTrilateration =
    nodes.some((n) => n.role === 'satellite') ||
    (visualData.formula ?? '').toLowerCase().includes('Δt') ||
    (visualData.formula ?? '').toLowerCase().includes('r');

  const dur = Math.max(1.0, 2.8 / speed);
  const circlePalette = isDark
    ? ['#6366F1', '#22D3EE', '#10B981']
    : ['#E94B0A', '#F4770B', '#FFB000'];
  const curveStroke = isDark ? '#6366F1' : '#F05A0A';
  const pulseColor = isDark ? '#22D3EE' : '#F4770B';

  return (
    <svg
      key={restartKey}
      viewBox="0 0 800 460"
      className="w-full h-full select-none"
      role="img"
      aria-label="Mathematical & Scientific Process Visualization"
    >
      {/* Coordinate grid */}
      <g className="stroke-[#E8E5E2] dark:stroke-slate-700/60" strokeWidth="0.9">
        {[120, 200, 280, 360, 440, 520, 600, 680].map((x) => (
          <line key={`vx-${x}`} x1={x} y1="50" x2={x} y2="400" strokeDasharray="3 5" />
        ))}
        {[90, 160, 230, 300, 370].map((y) => (
          <line key={`hy-${y}`} x1="80" y1={y} x2="720" y2={y} strokeDasharray="3 5" />
        ))}
      </g>

      {/* Formula bar */}
      {visualData.formula && (
        <g transform="translate(400, 36)">
          <rect
            x="-200"
            y="-18"
            width="400"
            height="32"
            rx="8"
            className="fill-white dark:fill-[#141C30] stroke-[#F05A0A]/40 dark:stroke-indigo-500/40"
          />
          <text
            y="3"
            textAnchor="middle"
            className="fill-[#F05A0A] dark:fill-cyan-300 text-[13px] font-mono-tech font-medium"
          >
            {visualData.formula}
          </text>
        </g>
      )}

      {isTrilateration ? (
        <g>
          {[
            { cx: 295, cy: 190, r: 120, color: circlePalette[0] },
            { cx: 485, cy: 195, r: 125, color: circlePalette[1] },
            { cx: 390, cy: 315, r: 115, color: circlePalette[2] },
          ].map((c, idx) => (
            <circle
              key={idx}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              fill={c.color}
              fillOpacity="0.07"
              stroke={c.color}
              strokeWidth="2"
              strokeDasharray={isPlaying && !reducedMotion ? '8 6' : undefined}
              className={isPlaying && !reducedMotion ? 'animate-dash-flow' : ''}
            />
          ))}
        </g>
      ) : (
        <g>
          <path
            d="M 100 245 Q 190 120 280 245 T 460 245 T 640 245 T 720 245"
            fill="none"
            stroke={curveStroke}
            strokeWidth="2.5"
          />
          {isPlaying && !reducedMotion && (
            <circle r="6" fill={pulseColor}>
              <animateMotion
                dur={`${dur}s`}
                repeatCount="indefinite"
                path="M 100 245 Q 190 120 280 245 T 460 245 T 640 245 T 720 245"
              />
            </circle>
          )}
        </g>
      )}

      {/* Plot Nodes */}
      {nodes.slice(0, 6).map((node, idx) => {
        const cx = node.x ?? 160 + (idx * 480) / Math.max(nodes.length - 1, 1);
        const cy = node.y ?? (idx % 2 === 0 ? 185 : 295);
        const isSelected = selectedNodeId === node.id;
        const isFix = node.role === 'output';
        return (
          <g
            key={node.id}
            transform={`translate(${cx}, ${cy})`}
            onClick={() => onSelectNode(isSelected ? null : node)}
            className="cursor-pointer"
          >
            <circle
              r={isFix ? 18 : 14}
              className="fill-white dark:fill-[#141C30]"
              stroke={isSelected ? pulseColor : isFix ? '#10B981' : curveStroke}
              strokeWidth={isSelected ? 3 : 2}
            />
            <circle r={5} fill={isFix ? '#10B981' : pulseColor} />
            <rect
              x="-66"
              y="22"
              width="132"
              height="38"
              rx="8"
              className="fill-white/95 dark:fill-[#141C30]/95 stroke-[#E8E5E2] dark:stroke-slate-700"
            />
            <text
              y="38"
              textAnchor="middle"
              className="fill-[#191919] dark:fill-slate-100 text-[11px] font-semibold"
            >
              {node.label.slice(0, 18)}
            </text>
            {node.sublabel && (
              <text
                y="52"
                textAnchor="middle"
                className="fill-[#707987] dark:fill-slate-400 text-[9.5px] font-mono-tech"
              >
                {node.sublabel.slice(0, 20)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
