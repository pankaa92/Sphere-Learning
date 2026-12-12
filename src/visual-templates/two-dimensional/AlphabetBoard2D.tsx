import React, { useEffect, useState } from 'react';
import type { Template2DProps } from './NeuralNetwork2D';
import type { VisualNode } from '../../types/lesson';
import { useTheme } from '../../contexts/ThemeContext';

export function AlphabetBoard2D({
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
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  const items: VisualNode[] = (visualData.nodes ?? [
    { id: 'a', label: 'A a', sublabel: 'Apple', role: 'core' },
    { id: 'b', label: 'B b', sublabel: 'Ball', role: 'input' },
    { id: 'c', label: 'C c', sublabel: 'Cat', role: 'process' },
    { id: 'd', label: 'D d', sublabel: 'Dog', role: 'output' },
  ]).slice(0, 24);

  useEffect(() => {
    setSpotlightIdx(0);
  }, [restartKey, items.length]);

  useEffect(() => {
    if (!isPlaying || reducedMotion || items.length === 0) return;
    const stepMs = Math.max(450, Math.round(1150 / speed));
    const timer = window.setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % items.length);
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion, speed, items.length]);

  const count = Math.max(items.length, 1);
  const cols =
    count <= 4
      ? count
      : count <= 6
        ? Math.min(count, 5)
        : count <= 8
          ? 4
          : count <= 20
            ? 5
            : 6;
  const rows = Math.ceil(count / cols);

  const hasBanner = Boolean(visualData.formula);
  const bannerHeight = hasBanner ? 48 : 14;
  const gapX = cols >= 6 ? 12 : 16;
  const gapY = rows >= 4 ? 12 : 16;
  const totalWidth = 760;
  const sidePad = 24;
  const cardW = Math.floor((totalWidth - sidePad * 2 - gapX * (cols - 1)) / cols);
  const cardH =
    rows === 1
      ? 168
      : rows === 2
        ? 122
        : rows === 3
          ? 94
          : 74;

  const contentHeight = bannerHeight + rows * cardH + (rows - 1) * gapY + 24;
  const charFontSize =
    rows >= 4
      ? 23
      : rows === 3
        ? 27
        : count <= 5
          ? 40
          : 32;

  const getRoleColors = (role: VisualNode['role'], isHighlighted: boolean) => {
    if (isHighlighted) {
      return isDark
        ? {
            fill: '#1E293B',
            stroke: '#22D3EE',
            charFill: '#67E8F9',
            subFill: '#E2E8F0',
            badgeFill: '#0E7490',
          }
        : {
            fill: '#FFF0E5',
            stroke: '#F05A0A',
            charFill: '#C2410C',
            subFill: '#431407',
            badgeFill: '#F05A0A',
          };
    }

    if (role === 'core' || role === 'security') {
      return isDark
        ? {
            fill: '#17213B',
            stroke: '#6366F1',
            charFill: '#A5B4FC',
            subFill: '#CBD5E1',
            badgeFill: '#4F46E5',
          }
        : {
            fill: '#FFF8F1',
            stroke: '#FDBA74',
            charFill: '#EA580C',
            subFill: '#57534E',
            badgeFill: '#FB923C',
          };
    }

    if (role === 'output' || role === 'storage') {
      return isDark
        ? {
            fill: '#142238',
            stroke: '#0284C7',
            charFill: '#7DD3FC',
            subFill: '#CBD5E1',
            badgeFill: '#0369A1',
          }
        : {
            fill: '#FEFCE8',
            stroke: '#FCD34D',
            charFill: '#B45309',
            subFill: '#57534E',
            badgeFill: '#F59E0B',
          };
    }

    return isDark
      ? {
          fill: '#141C30',
          stroke: '#334155',
          charFill: '#F1F5F9',
          subFill: '#94A3B8',
          badgeFill: '#334155',
        }
      : {
          fill: '#FFFFFF',
          stroke: '#E8E5E2',
          charFill: '#191919',
          subFill: '#707987',
          badgeFill: '#E8E5E2',
        };
  };

  return (
    <svg
      key={restartKey}
      viewBox={`0 0 ${totalWidth} ${contentHeight}`}
      className="w-full h-full select-none"
      role="img"
      aria-label="Interactive Alphabet and Language Tiles Board"
    >
      {/* Optional Title / Pattern Banner */}
      {hasBanner && (
        <g transform={`translate(${totalWidth / 2}, 26)`}>
          <rect
            x="-260"
            y="-17"
            width="520"
            height="34"
            rx="9"
            className="fill-[#FAF8F5] dark:fill-[#141C30] stroke-[#F05A0A]/35 dark:stroke-indigo-500/40"
            strokeWidth="1.3"
          />
          <text
            y="4"
            textAnchor="middle"
            className="fill-[#F05A0A] dark:fill-cyan-300 text-[13.5px] font-bold tracking-wide"
          >
            {visualData.formula}
          </text>
        </g>
      )}

      {/* Letter / Concept Tiles */}
      {items.map((node, idx) => {
        const row = Math.floor(idx / cols);
        const col = idx % cols;
        const itemsInRow = row === rows - 1 ? count - row * cols : cols;
        const rowWidth = itemsInRow * cardW + (itemsInRow - 1) * gapX;
        const startX = (totalWidth - rowWidth) / 2;
        const x = startX + col * (cardW + gapX);
        const y = bannerHeight + row * (cardH + gapY);

        const isSelected = selectedNodeId === node.id;
        const isSpot = isPlaying && !reducedMotion && spotlightIdx === idx;
        const isHighlighted = isSelected || isSpot || Boolean(node.highlight);
        const palette = getRoleColors(node.role, isHighlighted);
        const labelText = node.label;
        const isLongLabel = labelText.length > 7;
        const computedFont = isLongLabel
          ? Math.max(13, Math.round(charFontSize * 0.56))
          : charFontSize;

        return (
          <g
            key={node.id}
            transform={`translate(${x}, ${y})`}
            onClick={() => onSelectNode(isSelected ? null : node)}
            className="cursor-pointer"
          >
            {/* Card Body */}
            <rect
              x="0"
              y="0"
              width={cardW}
              height={cardH}
              rx={rows >= 4 ? 10 : 14}
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth={isHighlighted ? 2.4 : 1.4}
            />

            {/* Top accent bar */}
            <rect
              x="10"
              y="6"
              width={Math.max(18, cardW - 20)}
              height="3.5"
              rx="2"
              fill={palette.badgeFill}
              fillOpacity={isHighlighted ? 0.95 : 0.45}
            />

            {/* Main Character / Word */}
            <text
              x={cardW / 2}
              y={node.sublabel ? cardH * 0.52 : cardH * 0.58}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={palette.charFill}
              style={{ fontSize: `${computedFont}px` }}
              className="font-display font-bold tracking-tight"
            >
              {labelText.slice(0, 18)}
            </text>

            {/* Phonics / Example Sublabel */}
            {node.sublabel && (
              <text
                x={cardW / 2}
                y={cardH - (rows >= 4 ? 12 : 16)}
                textAnchor="middle"
                fill={palette.subFill}
                style={{ fontSize: rows >= 4 ? '10.5px' : count <= 5 ? '13px' : '11.5px' }}
                className="font-medium"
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
