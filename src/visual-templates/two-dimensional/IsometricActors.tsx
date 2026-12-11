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
}

/**
 * Editorial 2.5D isometric actors & labeled packet connectors inspired by visual system atlases.
 * Every actor responds to selection, theme, and playback state cleanly in SVG.
 */
export function IsometricActorNode({
  node,
  isDark,
  isPlaying,
  reducedMotion,
  isSelected,
  onSelect,
  speechText,
}: IsometricActorProps) {
  const ink = isDark ? '#E2E8F0' : '#1E242E';
  const selectRing = isDark ? '#22D3EE' : '#F05A0A';
  const role = node.role ?? 'process';
  const isHuman =
    role === 'input' &&
    /you|user|client|prompt|sam|alex|browser|tap|query|start|sender/i.test(
      `${node.label} ${node.sublabel ?? ''}`,
    );

  // Palette tuned for Warm Ivory + Vibrant Orange light mode & Indigo/Cyan dark mode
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

  return (
    <g
      transform={`translate(${node.cx}, ${node.cy})`}
      onClick={onSelect}
      className="cursor-pointer group"
    >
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

      {/* Optional Speech Callout Bubble above input/actor */}
      {bubble && (
        <g transform="translate(0, -64)">
          <rect
            x="-78"
            y="-18"
            width="156"
            height="25"
            rx="6"
            className="fill-white dark:fill-[#141C30] stroke-[#CBD5E1] dark:stroke-slate-600"
            strokeWidth="1.2"
          />
          <path
            d="M -5 7 L 0 13 L 5 7 Z"
            className="fill-white dark:fill-[#141C30] stroke-[#CBD5E1] dark:stroke-slate-600"
            strokeWidth="1"
          />
          <text
            y="-2"
            textAnchor="middle"
            className="fill-[#191919] dark:fill-slate-100 text-[10.5px] font-medium"
          >
            “{bubble.slice(0, 24)}”
          </text>
        </g>
      )}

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
            {/* Legs */}
            <rect x="-7" y="14" width="6" height="16" rx="2.5" fill="#334155" stroke={ink} strokeWidth="1.4" />
            <rect x="1" y="14" width="6" height="16" rx="2.5" fill="#334155" stroke={ink} strokeWidth="1.4" />
            {/* Torso / Jacket */}
            <path
              d="M -11 -4 C -11 -10 11 -10 11 -4 L 12 15 L -12 15 Z"
              fill={isDark ? '#6366F1' : '#E7D5BA'}
              stroke={ink}
              strokeWidth="1.6"
            />
            <line x1="0" y1="-6" x2="0" y2="15" stroke={ink} strokeWidth="1.1" strokeOpacity="0.45" />
            {/* Arms */}
            <rect x="-15" y="-4" width="5" height="15" rx="2.5" fill={isDark ? '#4F46E5' : '#DFC7A4'} stroke={ink} strokeWidth="1.4" />
            <rect x="10" y="-4" width="5" height="15" rx="2.5" fill={isDark ? '#4F46E5' : '#DFC7A4'} stroke={ink} strokeWidth="1.4" />
            {/* Head */}
            <circle cx="0" cy="-19" r="9.5" fill="#F3C9A5" stroke={ink} strokeWidth="1.6" />
            {/* Hair */}
            <path
              d="M -9.5 -20 C -9 -30 9 -30 9.5 -20 C 6 -25 -6 -25 -9.5 -20 Z"
              fill="#3A2E28"
              stroke={ink}
              strokeWidth="1.2"
            />
            {/* Eyes */}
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
            {/* Left Face */}
            <polygon
              points="-44,-6 0,16 0,38 -44,16"
              fill={cubeColors.left}
              stroke={ink}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Right Face */}
            <polygon
              points="44,-6 0,16 0,38 44,16"
              fill={cubeColors.right}
              stroke={ink}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Top Diamond Face */}
            <polygon
              points="0,-28 44,-6 0,16 -44,-6"
              fill={cubeColors.top}
              stroke={ink}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Top Emblem Plate */}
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
            {/* Role-Specific Emblem */}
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

      {/* Clean Unboxed Typography Label Below Actor */}
      <text
        y={isHuman ? 44 : 50}
        textAnchor="middle"
        className="fill-[#191919] dark:fill-slate-100 text-[12.5px] font-bold tracking-tight"
      >
        {node.label.slice(0, 18)}
      </text>
      {node.sublabel && (
        <text
          y={isHuman ? 59 : 65}
          textAnchor="middle"
          className="fill-[#707987] dark:fill-slate-400 text-[10.5px] font-medium"
        >
          {node.sublabel.slice(0, 22)}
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
}: TravelingPacketConnectorProps) {
  const goingRight = x2 >= x1;
  const startX = goingRight ? x1 + 18 : x1 - 18;
  const endX = goingRight ? x2 - 18 : x2 + 18;
  const midX = (startX + endX) / 2;
  const maxY = Math.max(y1, y2);
  const bendY = Math.min(395, maxY + 102);
  const d = bent
    ? `M ${startX} ${y1} L ${midX} ${bendY} L ${endX} ${y2}`
    : `M ${startX} ${y1} L ${endX} ${y2}`;

  const lineColor = isDark ? '#64748B' : '#94A3B8';
  const pillFill = isDark ? '#0EA5E9' : '#F05A0A';
  const pillStroke = isDark ? '#7DD3FC' : '#FDBA74';
  const dur = Math.max(1.1, 2.6 / speed);
  const cleanLabel = label.slice(0, 12);
  const pillWidth = Math.max(38, cleanLabel.length * 6.5 + 16);

  return (
    <g>
      <path
        id={id}
        d={d}
        fill="none"
        stroke={lineColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.65"
      />

      {isPlaying && !reducedMotion && (
        <g>
          <rect
            x={-pillWidth / 2}
            y="-10"
            width={pillWidth}
            height="20"
            rx="10"
            fill={pillFill}
            stroke={pillStroke}
            strokeWidth="1.2"
          />
          <text
            y="3.5"
            textAnchor="middle"
            className="fill-white text-[10px] font-semibold tracking-wide"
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
