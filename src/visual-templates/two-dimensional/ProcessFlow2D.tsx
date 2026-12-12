import React from 'react';
import type { Template2DProps } from './NeuralNetwork2D';
import type { VisualLink, VisualNode } from '../../types/lesson';
import { useTheme } from '../../contexts/ThemeContext';
import { IsometricActorNode, TravelingPacketConnector } from './IsometricActors';

export function ProcessFlow2D({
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

  const nodes: VisualNode[] =
    visualData.nodes && visualData.nodes.length > 0
      ? visualData.nodes
      : (visualData.stages ?? []).map((s, idx) => ({
          id: `stage-${idx + 1}`,
          label: s.title,
          sublabel: s.step,
          description: s.detail,
          role: idx === 0 ? 'input' : idx === (visualData.stages?.length ?? 1) - 1 ? 'output' : 'process',
        }));

  const fallbackNodes: VisualNode[] =
    nodes.length > 0
      ? nodes
      : [
          { id: 's1', label: 'You', sublabel: 'Send prompt', role: 'input' },
          { id: 's2', label: 'Process', sublabel: 'Transform', role: 'core' },
          { id: 's3', label: 'Verify', sublabel: 'Check', role: 'security' },
          { id: 's4', label: 'Output', sublabel: 'Complete', role: 'output' },
        ];

  const items = fallbackNodes.slice(0, 6);
  const cols = items.length <= 4 ? items.length : Math.ceil(items.length / 2);
  const nodeScale = items.length <= 3 ? 1.38 : items.length === 4 ? 1.25 : 1.15;

  const positioned = items.map((item, idx) => {
    const row = items.length <= 4 ? 0 : Math.floor(idx / cols);
    const col = items.length <= 4 ? idx : idx % cols;
    const x =
      cols === 1
        ? 400
        : cols === 2
          ? col === 0
            ? 230
            : 570
          : cols === 3
            ? 135 + col * 265
            : 100 + col * 200;
    const y = items.length <= 4 ? 138 : row === 0 ? 116 : 276;
    return { ...item, cx: item.x ?? x, cy: item.y ?? y };
  });

  const nodeMap = new Map(positioned.map((n) => [n.id, n]));
  const links: VisualLink[] =
    visualData.links && visualData.links.length > 0
      ? visualData.links
      : positioned.slice(0, -1).map((curr, idx) => ({
          from: curr.id,
          to: positioned[idx + 1].id,
          label: idx === 0 ? 'text' : `step ${idx + 1}`,
        }));

  const hasBubble = positioned.some((n) => n.role === 'input' && Boolean(n.sublabel));
  const minX = Math.min(...positioned.map((n) => n.cx));
  const maxX = Math.max(...positioned.map((n) => n.cx));
  const minY = Math.min(...positioned.map((n) => n.cy));
  const maxY = Math.max(...positioned.map((n) => n.cy));

  const topPad = hasBubble ? Math.round(92 * nodeScale) : Math.round(52 * nodeScale);
  const bottomPad = Math.round(56 * nodeScale) + 34;
  const vbX = Math.max(0, Math.min(28, Math.floor(minX - 106)));
  const vbRight = Math.min(800, Math.max(772, Math.ceil(maxX + 106)));
  const vbY = Math.max(0, Math.floor(minY - topPad));
  const vbBottom = Math.ceil(maxY + bottomPad);
  const vbH = Math.max(210, vbBottom - vbY);

  return (
    <svg
      key={restartKey}
      viewBox={`${vbX} ${vbY} ${vbRight - vbX} ${vbH}`}
      className="w-full h-full select-none"
      role="img"
      aria-label="Process Flowchart Diagram"
    >
      {/* Traveling Labeled Packets along connectors */}
      {links.map((link, idx) => {
        const curr = nodeMap.get(link.from);
        const next = nodeMap.get(link.to);
        if (!curr || !next) return null;
        const sameRow = Math.abs(curr.cy - next.cy) < 25;

        return (
          <TravelingPacketConnector
            key={`${curr.id}-${next.id}-${idx}`}
            id={`proc-iso-path-${idx}`}
            x1={curr.cx}
            y1={curr.cy + 2}
            x2={next.cx}
            y2={next.cy + 2}
            label={link.label ?? 'flow'}
            isDark={isDark}
            isPlaying={isPlaying}
            speed={speed}
            reducedMotion={reducedMotion}
            delayIdx={idx}
            bent={sameRow && items.length <= 4}
            bendOffset={96}
            nodeOffset={Math.round(44 * nodeScale)}
          />
        );
      })}

      {/* Isometric Nodes */}
      {positioned.map((node) => {
        const isSelected = selectedNodeId === node.id;
        return (
          <IsometricActorNode
            key={node.id}
            node={node}
            isDark={isDark}
            isPlaying={isPlaying}
            reducedMotion={reducedMotion}
            isSelected={isSelected}
            onSelect={() => onSelectNode(isSelected ? null : node)}
            scale={nodeScale}
          />
        );
      })}
    </svg>
  );
}
