import React from 'react';
import type { VisualNode } from '../../types/lesson';

interface IsometricActorProps {
  node: VisualNode & { cx: number; cy: number };
  isDark: boolean;
  isPlaying: boolean;
  reducedMotion: boolean;
  isSelected: boolean;
  onSelect: () => void;
  speechText?: string;
  scale?: number;
}

/**
 * Editorial 2.5D isometric actors & labeled packet connectors sized generously
 * to command the visual stage with crisp readability on desktop and mobile.
 */
export function IsometricActorNode({
  node,
  isDark,
  isPlaying,
  reducedMotion,
  isSelected,
  onSelect,
  speechText,
  scale = 1.28,
}: IsometricActorProps) {
  const ink = isDark ? '#E2E8F0' : '#1E242E';
  const selectRing = isDark ? '#22D3EE' : '#F05A0A';
  const role = node.role ?? 'process';
  const isHuman =
    role === 'input' &&
    /you|user|client|prompt|sam|alex|browser|tap|query|start|sender/i.test(
      `${node.label} ${node.sublabel ?? ''}`,
    );

  const cubeColors = (() => {
    if (role === 'core') {
      return isDark
        ? { top: '#818CF8', left: '#4F46E5', right: '#3730A3', badge: '#ECFEFF', emblem: '#0F172A' }
        : { top: '#AEDD7E', left: '#82B958', right: '#6C9E45', badge: '#F7FCEB', emblem: '#253118' };
    }
    if (role === 'security') {
      return isDark
        ? { top: '#34D399', left: '#059669', right: '#047857', badge: '#ECFDF5', emblem: '#064E3B' }
        : { top: '#FDBA74', left: '#F05A0A', right: '#C2410C', badge: '#FFF7ED', emblem: '#431407' };
    }
    if (role === 'storage') {
      return isDark
        ? { top: '#38BDF8', left: '#0284C7', right: '#0369A1', badge: '#F0F9FF', emblem: '#0C4A6E' }
        : { top: '#FDE68A', left: '#F59E0B', right: '#D97706', badge: '#FFFBEB', emblem: '#451A03' };
    }
    if (role === 'output') {
      return isDark
        ? { top: '#22D3EE', left: '#0891B2', right: '#0E7490', badge: '#ECFEFF', emblem: '#083344' }
        : { top: '#FCD34D', left: '#F4770B', right: '#E94B0A', badge: '#FFF0E5', emblem: '#431407' };
    }
    return isDark
      ? { top: '#93C5FD', left: '#3B82F6', right: '#1D4ED8', badge: '#EFF6FF', emblem: '#1E3A8A' }
      : { top: '#FED7AA', left: '#FB923C', right: '#EA580C', badge: '#FFF7ED', emblem: '#431407' };
  })();

  const rawBubble = speechText ?? (role === 'input' ? node.sublabel : undefined);
  const bubble = rawBubble ? rawBubble.replace(/^["'“”]+|["'“”]+$/g, '').trim() : undefined;
  const floatAnim = isPlaying && !reducedMotion && (role === 'core' || isSelected);
  const labelOffset = Math.round((isHuman ? 48 : 54) * scale);
  const sublabelOffset = labelOffset + 17;

  return (
    <g
      transform={`translate(${node.cx}, ${node.cy})`}
      onClick={onSelect}
      className="cursor-pointer group"
    >
      {/* Scaled Actor Artwork */}
      <g transform={`scale(${scale})`}>
        {/* Active selection halo */}
        {isSelected && (
          <ellipse
            cx="0"
            cy="14"
            rx="54"
            ry="24"
            fill="none"
            stroke={selectRing}
            strokeWidth="2.2"
            strokeDasharray="5 4"
          />
        )}

        {/* Ground shadow */}
        <ellipse
          cx="0"
          cy="26"
          rx={isHuman ? 18 : 42}
          ry={isHuman ? 6 : 16}
          fill={isDark ? '#020617' : '#191919'}
          fillOpacity={isDark ? 0.5 : 0.08}
        />

        {/* Main Isometric Artwork */}
        <g>
          {floatAnim && (
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 0 -4; 0 0"
              dur="3.2s"
              repeatCount="indefinite"
            />
          )}

          {isHuman ? (
            /* Illustrated Human / Client Character */
            <g transform="translate(0, -10)">
              <rect x="-7" y="14" width="6" height="16" rx="2.5" fill="#334155" stroke={ink} strokeWidth="1.4" />
              <rect x="1" y="14" width="6" height="16" rx="2.5" fill="#334155" stroke={ink} strokeWidth="1.4" />
              <path
                d="M -11 -4 C -11 -10 11 -10 11 -4 L 12 15 L -12 15 Z"
                fill={isDark ? '#6366F1' : '#E7D5BA'}
                stroke={ink}
                strokeWidth="1.6"
              />
              <line x1="0" y1="-6" x2="0" y2="15" stroke={ink} strokeWidth="1.1" strokeOpacity="0.45" />
              <rect x="-15" y="-4" width="5" height="15" rx="2.5" fill={isDark ? '#4F46E5' : '#DFC7A4'} stroke={ink} strokeWidth="1.4" />
              <rect x="10" y="-4" width="5" height="15" rx="2.5" fill={isDark ? '#4F46E5' : '#DFC7A4'} stroke={ink} strokeWidth="1.4" />
              <circle cx="0" cy="-19" r="9.5" fill="#F3C9A5" stroke={ink} strokeWidth="1.6" />
              <path
                d="M -9.5 -20 C -9 -30 9 -30 9.5 -20 C 6 -25 -6 -25 -9.5 -20 Z"
                fill="#3A2E28"
                stroke={ink}
                strokeWidth="1.2"
              />
              <circle cx="-3" cy="-18.5" r="1.1" fill={ink} />
              <circle cx="3" cy="-18.5" r="1.1" fill={ink} />
            </g>
          ) : role === 'storage' ? (
            /* Isometric Cylinder Database Drum */
            <g transform="translate(0, -6)">
              <path
                d="M -34 -8 L -34 18 A 34 14 0 0 0 34 18 L 34 -8 Z"
                fill={cubeColors.left}
                stroke={ink}
                strokeWidth="1.6"
              />
              <path
                d="M -34 4 A 34 13 0 0 0 34 4"
                fill="none"
                stroke={ink}
                strokeWidth="1.2"
                strokeOpacity="0.45"
              />
              <ellipse
                cx="0"
                cy="-8"
                rx="34"
                ry="14"
                fill={cubeColors.top}
                stroke={ink}
                strokeWidth="1.6"
              />
              <ellipse cx="0" cy="-8" rx="19" ry="7.5" fill={cubeColors.badge} stroke={ink} strokeWidth="1" strokeOpacity="0.4" />
            </g>
          ) : (
            /* 2.5D Isometric Architectural Cube / Processor Block */
            <g transform="translate(0, -6)">
              <polygon
                points="-44,-6 0,16 0,38 -44,16"
                fill={cubeColors.left}
                stroke={ink}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <polygon
                points="44,-6 0,16 0,38 44,16"
                fill={cubeColors.right}
                stroke={ink}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <polygon
                points="0,-28 44,-6 0,16 -44,-6"
                fill={cubeColors.top}
                stroke={ink}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <ellipse
                cx="0"
                cy="-6"
                rx="22"
                ry="11"
                fill={cubeColors.badge}
                stroke={ink}
                strokeWidth="1.1"
                strokeOpacity="0.35"
              />
              {role === 'core' && (
                <g transform="translate(0, -6)">
                  <path
                    d="M 0 -7 L 2.2 -1.8 L 8 0 L 2.2 1.8 L 0 7 L -2.2 1.8 L -8 0 L -2.2 -1.8 Z"
                    fill="none"
                    stroke={cubeColors.emblem}
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  >
                    {isPlaying && !reducedMotion && (
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0"
                        to="360"
                        dur="9s"
                        repeatCount="indefinite"
                      />
                    )}
                  </path>
                  <circle cx="10" cy="0" r="1.4" fill={cubeColors.emblem} />
                </g>
              )}
              {role === 'security' && (
                <g transform="translate(0, -6)">
                  <rect x="-5" y="-2" width="10" height="7" rx="1.5" fill={cubeColors.emblem} />
                  <path d="M -3 -2 V -5 A 3 3 0 0 1 3 -5 V -2" fill="none" stroke={cubeColors.emblem} strokeWidth="1.6" />
                </g>
              )}
              {(role === 'process' || role === 'output' || role === 'input') && (
                <g transform="translate(0, -6)">
                  <circle cx="-6" cy="0" r="2.2" fill={cubeColors.emblem} />
                  <circle cx="0" cy="0" r="2.2" fill={cubeColors.emblem} fillOpacity="0.65" />
                  <circle cx="6" cy="0" r="2.2" fill={cubeColors.emblem} fillOpacity="0.35" />
                </g>
              )}
            </g>
          )}
        </g>
      </g>

      {/* Crisp Speech Callout Bubble above input/actor */}
      {bubble && (
        <g transform={`translate(0, ${Math.round(-68 * scale)})`}>
          <rect
            x="-88"
            y="-20"
            width="176"
            height="28"
            rx="7"
            className="fill-white dark:fill-[#141C30] stroke-[#CBD5E1] dark:stroke-slate-600"
            strokeWidth="1.3"
          />
          <path
            d="M -6 8 L 0 15 L 6 8 Z"
            className="fill-white dark:fill-[#141C30] stroke-[#CBD5E1] dark:stroke-slate-600"
            strokeWidth="1.1"
          />
          <text
            y="-2"
            textAnchor="middle"
            className="fill-[#191919] dark:fill-slate-100 text-[11.5px] font-medium"
          >
            “{bubble.slice(0, 24)}”
          </text>
        </g>
      )}

      {/* Clean Unboxed Typography Label Below Actor */}
      <text
        y={labelOffset}
        textAnchor="middle"
        className="fill-[#191919] dark:fill-slate-100 text-[14px] font-bold tracking-tight"
      >
        {node.label.slice(0, 20)}
      </text>
      {node.sublabel && (
        <text
          y={sublabelOffset}
          textAnchor="middle"
          className="fill-[#707987] dark:fill-slate-400 text-[11.5px] font-medium"
        >
          {node.sublabel.slice(0, 24)}
        </text>
      )}
    </g>
  );
}

interface TravelingPacketConnectorProps {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  isDark: boolean;
  isPlaying: boolean;
  speed: number;
  reducedMotion: boolean;
  delayIdx?: number;
  bent?: boolean;
  bendOffset?: number;
  nodeOffset?: number;
}

export function TravelingPacketConnector({
  id,
  x1,
  y1,
  x2,
  y2,
  label = 'data',
  isDark,
  isPlaying,
  speed,
  reducedMotion,
  delayIdx = 0,
  bent = true,
  bendOffset = 104,
  nodeOffset = 54,
}: TravelingPacketConnectorProps) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const goingRight = dx >= 0;

  let startX: number;
  let startY: number;
  let endX: number;
  let endY: number;
  let d: string;

  if (bent && Math.abs(dx) > nodeOffset * 2 + 20) {
    startX = goingRight ? x1 + nodeOffset : x1 - nodeOffset;
    endX = goingRight ? x2 - nodeOffset : x2 + nodeOffset;
    startY = y1;
    endY = y2;
    const midX = (startX + endX) / 2;
    const maxY = Math.max(startY, endY);
    const ctrlY = maxY + bendOffset;
    d = `M ${startX} ${startY} Q ${midX} ${ctrlY} ${endX} ${endY}`;
  } else {
    const inset = Math.min(nodeOffset * 0.68, dist * 0.22);
    const ux = dx / dist;
    const uy = dy / dist;
    startX = x1 + ux * inset;
    startY = y1 + uy * inset;
    endX = x2 - ux * inset;
    endY = y2 - uy * inset;
    d = `M ${startX} ${startY} L ${endX} ${endY}`;
  }

  const lineColor = isDark ? '#64748B' : '#94A3B8';
  const pillFill = isDark ? '#0EA5E9' : '#F05A0A';
  const pillStroke = isDark ? '#7DD3FC' : '#FDBA74';
  const dur = Math.max(1.1, 2.5 / speed);
  const cleanLabel = label.slice(0, 13);
  const pillWidth = Math.max(46, cleanLabel.length * 7.2 + 18);

  return (
    <g>
      <path
        id={id}
        d={d}
        fill="none"
        stroke={lineColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.68"
      />

      {isPlaying && !reducedMotion && (
        <g>
          <rect
            x={-pillWidth / 2}
            y="-12"
            width={pillWidth}
            height="24"
            rx="12"
            fill={pillFill}
            stroke={pillStroke}
            strokeWidth="1.4"
          />
          <text
            y="4"
            textAnchor="middle"
            className="fill-white text-[11px] font-semibold tracking-wide"
          >
            {cleanLabel}
          </text>
          <animateMotion
            dur={`${dur}s`}
            begin={`${delayIdx * 0.45}s`}
            repeatCount="indefinite"
          >
            <mpath href={`#${id}`} />
          </animateMotion>
        </g>
      )}
    </g>
  );
}
