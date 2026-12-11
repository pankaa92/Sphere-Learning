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

  const positioned = items.map((item, idx) => {
    const row = items.length <= 4 ? 0 : Math.floor(idx / cols);
    const col = items.length <= 4 ? idx : idx % cols;
    const x = cols === 1 ? 400 : 145 + (col * 510) / Math.max(cols - 1, 1);
    const y = items.length <= 4 ? 200 : row === 0 ? 148 : 308;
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

  return (
    <svg
      key={restartKey}
      viewBox="0 0 800 440"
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
            y1={curr.cy + 14}
            x2={next.cx}
            y2={next.cy + 14}
            label={link.label ?? 'flow'}
            isDark={isDark}
            isPlaying={isPlaying}
            speed={speed}
            reducedMotion={reducedMotion}
            delayIdx={idx}
            bent={sameRow && items.length <= 4}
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
          />
        );
      })}
    </svg>
  );
}
