import React from 'react';
import type { Template2DProps } from './NeuralNetwork2D';
import { useTheme } from '../../contexts/ThemeContext';

export function SatelliteSignal2D({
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
    { id: 'sat-1', label: 'GPS Sat A', sublabel: '20,200 km', role: 'satellite', x: 170, y: 95 },
    { id: 'sat-2', label: 'GPS Sat B', sublabel: 'L1 1575 MHz', role: 'satellite', x: 400, y: 72 },
    { id: 'sat-3', label: 'GPS Sat C', sublabel: 'Atomic Clock', role: 'satellite', x: 630, y: 98 },
    { id: 'rx', label: 'Receiver', sublabel: 'Smartphone', role: 'receiver', x: 400, y: 345 },
  ];

  const satellites = nodes.filter((n) => n.role === 'satellite' || (n.y ?? 200) < 220);
  const receivers = nodes.filter((n) => !satellites.includes(n));

  const positionedSats = satellites.map((s, idx) => ({
    ...s,
    cx: s.x ?? (160 + (idx * 480) / Math.max(satellites.length - 1, 1)),
    cy: s.y ?? (idx % 2 === 0 ? 105 : 75),
  }));

  const positionedRx = (receivers.length > 0 ? receivers : [{ id: 'rx', label: 'Ground Receiver', role: 'receiver' as const }]).map(
    (r, idx) => ({
      ...r,
      cx: r.x ?? (receivers.length <= 1 ? 400 : 220 + idx * 360),
      cy: r.y ?? 316,
    }),
  );

  const minSatY = Math.min(...positionedSats.map((s) => s.cy), 72);
  const maxRxY = Math.max(...positionedRx.map((r) => r.cy), 316);
  const vbY = Math.max(0, Math.floor(minSatY - 54));
  const vbBottom = Math.ceil(maxRxY + 56);
  const vbH = Math.max(320, vbBottom - vbY);

  const dur = Math.max(0.9, 2.0 / speed);
  const signalColor = isDark ? '#22D3EE' : '#F05A0A';
  const orbitStroke = isDark ? '#6366F1' : '#F4770B';

  return (
    <svg
      key={restartKey}
      viewBox={`20 ${vbY} 760 ${vbH}`}
      className="w-full h-full select-none"
      role="img"
      aria-label="Satellite Signal Transmission Diagram"
    >
      <defs>
        <radialGradient id="earthArcGrad" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor={signalColor} stopOpacity="0.22" />
          <stop offset="100%" stopColor={orbitStroke} stopOpacity="0.05" />
        </radialGradient>
      </defs>

      {/* Orbital arc */}
      <path
        d="M 40 155 Q 400 12 760 155"
        fill="none"
        stroke={orbitStroke}
        strokeOpacity="0.35"
        strokeDasharray="6 6"
        strokeWidth="1.7"
      />

      {/* Earth curvature horizon */}
      <path
        d="M -40 430 Q 400 245 840 430 Z"
        fill="url(#earthArcGrad)"
        stroke={signalColor}
        strokeOpacity="0.35"
        strokeWidth="1.7"
      />

      {/* Signal beams */}
      {positionedSats.map((sat, sIdx) => {
        const target = positionedRx[sIdx % positionedRx.length];
        const pathId = `sat-beam-${sIdx}`;
        const d = `M ${sat.cx} ${sat.cy + 24} L ${target.cx} ${target.cy - 26}`;

        return (
          <g key={sat.id}>
            <path
              id={pathId}
              d={d}
              stroke={signalColor}
              strokeWidth="2.1"
              strokeOpacity="0.48"
              strokeDasharray="6 6"
            />
            {isPlaying && !reducedMotion && (
              <>
                <circle r="5.5" fill={signalColor}>
                  <animateMotion dur={`${dur}s`} begin={`${sIdx * 0.4}s`} repeatCount="indefinite">
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                </circle>
                <circle cx={sat.cx} cy={sat.cy + 20} r="10" fill="none" stroke={signalColor} strokeOpacity="0.6">
                  <animate attributeName="r" values="10;46" dur={`${dur}s`} begin={`${sIdx * 0.4}s`} repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" values="0.7;0" dur={`${dur}s`} begin={`${sIdx * 0.4}s`} repeatCount="indefinite" />
                </circle>
              </>
            )}
          </g>
        );
      })}

      {/* Satellites */}
      {positionedSats.map((sat) => {
        const isSelected = selectedNodeId === sat.id;
        return (
          <g
            key={sat.id}
            transform={`translate(${sat.cx}, ${sat.cy}) scale(1.24)`}
            onClick={() => onSelectNode(isSelected ? null : sat)}
            className="cursor-pointer"
          >
            <rect x="-44" y="-8" width="24" height="16" rx="2" fill={isDark ? '#4F46E5' : '#191919'} fillOpacity="0.85" />
            <rect x="20" y="-8" width="24" height="16" rx="2" fill={isDark ? '#4F46E5' : '#191919'} fillOpacity="0.85" />
            <rect
              x="-14"
              y="-12"
              width="28"
              height="24"
              rx="4"
              fill="#F59E0B"
              stroke={isSelected ? signalColor : '#FDE68A'}
              strokeWidth={isSelected ? 2.5 : 1.2}
            />
            <path d="M -8 12 Q 0 22 8 12" fill="none" stroke={signalColor} strokeWidth="2" />
            <text
              y="-22"
              textAnchor="middle"
              className="fill-[#191919] dark:fill-slate-100 text-[11.5px] font-bold"
            >
              {sat.label.slice(0, 16)}
            </text>
            {sat.sublabel && (
              <text
                y="34"
                textAnchor="middle"
                className="fill-[#F05A0A] dark:fill-cyan-300 text-[9.5px] font-mono-tech"
              >
                {sat.sublabel.slice(0, 18)}
              </text>
            )}
          </g>
        );
      })}

      {/* Ground Receivers */}
      {positionedRx.map((rx) => {
        const isSelected = selectedNodeId === rx.id;
        return (
          <g
            key={rx.id}
            transform={`translate(${rx.cx}, ${rx.cy}) scale(1.18)`}
            onClick={() => onSelectNode(isSelected ? null : rx)}
            className="cursor-pointer"
          >
            <rect
              x="-60"
              y="-25"
              width="120"
              height="50"
              rx="10"
              className="fill-white dark:fill-[#141C30]"
              stroke={isSelected ? signalColor : orbitStroke}
              strokeWidth={isSelected ? 2.6 : 1.7}
            />
            <text
              y="-2"
              textAnchor="middle"
              className="fill-[#191919] dark:fill-slate-100 text-[12px] font-bold"
            >
              {rx.label.slice(0, 16)}
            </text>
            {rx.sublabel && (
              <text
                y="14"
                textAnchor="middle"
                className="fill-[#707987] dark:fill-slate-400 text-[10px]"
              >
                {rx.sublabel.slice(0, 18)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
