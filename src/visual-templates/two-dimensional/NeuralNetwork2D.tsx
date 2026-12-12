import React from 'react';
import type { SceneVisualData, VisualNode } from '../../types/lesson';
import { useTheme } from '../../contexts/ThemeContext';

export interface Template2DProps {
  visualData: SceneVisualData;
  isPlaying: boolean;
  speed: number;
  restartKey: number;
  reducedMotion: boolean;
  selectedNodeId: string | null;
  onSelectNode: (node: VisualNode | null) => void;
}

export function NeuralNetwork2D({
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

  const rawNodes = visualData.nodes ?? [
    { id: 'in-1', label: 'Token IDs', layer: 0, role: 'input' },
    { id: 'in-2', label: 'Position', layer: 0, role: 'input' },
    { id: 'h1-1', label: 'Query (Q)', layer: 1, role: 'process' },
    { id: 'h1-2', label: 'Key (K)', layer: 1, role: 'process' },
    { id: 'h1-3', label: 'Value (V)', layer: 1, role: 'process' },
    { id: 'h2-1', label: 'Self-Attention', layer: 2, role: 'core' },
    { id: 'h2-2', label: 'Feed Forward', layer: 2, role: 'process' },
    { id: 'out-1', label: 'Next Token', layer: 3, role: 'output' },
  ];

  // Group nodes by layer
  const layersMap = new Map<number, VisualNode[]>();
  rawNodes.forEach((node, index) => {
    const l = typeof node.layer === 'number' ? node.layer : index % 4;
    const arr = layersMap.get(l) ?? [];
    arr.push(node);
    layersMap.set(l, arr);
  });

  const sortedLayers = Array.from(layersMap.keys()).sort((a, b) => a - b);
  const layerCount = Math.max(sortedLayers.length, 1);

  const positionedNodes = sortedLayers.flatMap((layerIdx, colIdx) => {
    const list = layersMap.get(layerIdx) ?? [];
    const x =
      layerCount === 1 ? 400 : 120 + (colIdx * 560) / Math.max(layerCount - 1, 1);
    return list.map((node, rowIdx) => {
      const y =
        list.length === 1
          ? 210
          : 92 + (rowIdx * 232) / Math.max(list.length - 1, 1);
      return { ...node, cx: node.x ?? x, cy: node.y ?? y, colIdx };
    });
  });

  const nodeById = new Map(positionedNodes.map((n) => [n.id, n]));

  const links =
    visualData.links && visualData.links.length > 0
      ? visualData.links
      : positionedNodes.flatMap((src) =>
          positionedNodes
            .filter((dst) => dst.colIdx === src.colIdx + 1)
            .map((dst) => ({ from: src.id, to: dst.id, animated: true })),
        );

  const minX = Math.min(...positionedNodes.map((n) => n.cx));
  const maxX = Math.max(...positionedNodes.map((n) => n.cx));
  const minY = Math.min(...positionedNodes.map((n) => n.cy));
  const maxY = Math.max(...positionedNodes.map((n) => n.cy));
  const vbX = Math.max(0, Math.min(30, Math.floor(minX - 85)));
  const vbRight = Math.min(800, Math.max(770, Math.ceil(maxX + 85)));
  const vbY = Math.max(0, Math.min(8, Math.floor(minY - 62)));
  const vbH = Math.max(360, Math.ceil(maxY + 76) - vbY);

  const durationSec = Math.max(0.8, 2.4 / speed);
  const pulseColor = isDark ? '#22D3EE' : '#F05A0A';
  const gradStart = isDark ? '#6366F1' : '#E94B0A';
  const gradEnd = isDark ? '#22D3EE' : '#FFB000';

  return (
    <svg
      key={restartKey}
      viewBox={`${vbX} ${vbY} ${vbRight - vbX} ${vbH}`}
      className="w-full h-full select-none"
      role="img"
      aria-label="Neural Network Architecture Diagram"
    >
      <defs>
        <linearGradient id="nnEdgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={gradStart} stopOpacity="0.45" />
          <stop offset="100%" stopColor={gradEnd} stopOpacity="0.75" />
        </linearGradient>
        <filter id="nnGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Subtle architectural grid */}
      <g className="opacity-20" stroke={isDark ? '#64748B' : '#89909B'} strokeWidth="0.6">
        {[100, 190, 280, 370].map((y) => (
          <line key={y} x1="40" y1={y} x2="760" y2={y} strokeDasharray="3 6" />
        ))}
      </g>

      {/* Layer column headers */}
      {sortedLayers.map((layerIdx, colIdx) => {
        const x =
          layerCount === 1 ? 400 : 120 + (colIdx * 560) / Math.max(layerCount - 1, 1);
        const label =
          colIdx === 0
            ? 'Input Layer'
            : colIdx === layerCount - 1
              ? 'Output Layer'
              : `Hidden Layer ${colIdx}`;
        return (
          <text
            key={layerIdx}
            x={x}
            y={32}
            textAnchor="middle"
            className="fill-[#707987] dark:fill-slate-400 text-[12px] font-semibold tracking-wide"
          >
            {label}
          </text>
        );
      })}

      {/* Links + Signal Pulses */}
      {links.map((link, idx) => {
        const src = nodeById.get(link.from);
        const dst = nodeById.get(link.to);
        if (!src || !dst) return null;
        const pathId = `nn-path-${idx}`;
        const midX = (src.cx + dst.cx) / 2;
        const d = `M ${src.cx} ${src.cy} C ${midX} ${src.cy}, ${midX} ${dst.cy}, ${dst.cx} ${dst.cy}`;
        const isHighlighted =
          selectedNodeId === src.id || selectedNodeId === dst.id;

        return (
          <g key={`${link.from}-${link.to}-${idx}`}>
            <path
              id={pathId}
              d={d}
              fill="none"
              stroke="url(#nnEdgeGrad)"
              strokeWidth={isHighlighted ? 2.8 : 1.7}
              strokeOpacity={isHighlighted ? 0.95 : 0.48}
            />
            {isPlaying && !reducedMotion && (
              <circle r="5.5" fill={pulseColor} filter="url(#nnGlow)">
                <animateMotion
                  dur={`${durationSec}s`}
                  begin={`${(idx % 5) * 0.28}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#${pathId}`} />
                </animateMotion>
              </circle>
            )}
          </g>
        );
      })}

      {/* Neurons / Nodes */}
      {positionedNodes.map((node) => {
        const isSelected = selectedNodeId === node.id;
        const isOutput = node.role === 'output';
        const isInput = node.role === 'input';
        const ringColor = isDark
          ? isOutput
            ? '#22D3EE'
            : isInput
              ? '#818CF8'
              : '#6366F1'
          : isOutput
            ? '#F05A0A'
            : isInput
              ? '#F4770B'
              : '#E94B0A';

        return (
          <g
            key={node.id}
            transform={`translate(${node.cx}, ${node.cy})`}
            onClick={() => onSelectNode(isSelected ? null : node)}
            className="cursor-pointer group"
          >
            {isSelected && (
              <circle
                r="39"
                fill="none"
                stroke={pulseColor}
                strokeWidth="2.2"
                strokeDasharray="4 3"
              />
            )}
            <circle
              r="30"
              className="fill-white dark:fill-[#141C30] transition-colors"
              stroke={ringColor}
              strokeWidth={isSelected || node.highlight ? 3 : 2}
            />
            <circle
              r="13.5"
              fill={ringColor}
              fillOpacity={isSelected ? 0.9 : 0.26}
            />
            <text
              y="47"
              textAnchor="middle"
              className="fill-[#191919] dark:fill-slate-100 text-[13px] font-bold"
            >
              {node.label.slice(0, 20)}
            </text>
            {node.sublabel && (
              <text
                y="63"
                textAnchor="middle"
                className="fill-[#707987] dark:fill-slate-400 text-[11px] font-medium"
              >
                {node.sublabel.slice(0, 22)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
