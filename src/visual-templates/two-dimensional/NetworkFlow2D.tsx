import React from 'react';
import type { Template2DProps } from './NeuralNetwork2D';
import type { VisualLink, VisualNode } from '../../types/lesson';
import { useTheme } from '../../contexts/ThemeContext';
import { IsometricActorNode, TravelingPacketConnector } from './IsometricActors';

export function NetworkFlow2D({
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

  const nodes: VisualNode[] = visualData.nodes ?? [
    { id: 'client', label: 'You', sublabel: 'chat app', role: 'input' },
    { id: 'dns', label: 'Gateway', sublabel: 'router', role: 'process' },
    { id: 'router', label: 'Core Engine', sublabel: 'processor', role: 'core' },
    { id: 'server', label: 'Response', sublabel: 'output', role: 'output' },
  ];

  const count = Math.max(nodes.length, 1);
  const positioned = nodes.map((node, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const defaultX = count <= 4 ? 140 + (i * 520) / Math.max(count - 1, 1) : 130 + col * 180;
    const defaultY = count <= 4 ? (i % 2 === 0 ? 225 : 245) : 165 + row * 165;
    return {
      ...node,
      cx: node.x ?? defaultX,
      cy: node.y ?? defaultY,
    };
  });

  const nodeMap = new Map(positioned.map((n) => [n.id, n]));
  const links: VisualLink[] =
    visualData.links && visualData.links.length > 0
      ? visualData.links
      : positioned.slice(0, -1).map((n, i) => ({
          from: n.id,
          to: positioned[i + 1].id,
          label: i === 0 ? 'request' : 'packet',
          animated: true,
        }));

  return (
    <svg
      key={restartKey}
      viewBox="0 0 800 440"
      className="w-full h-full select-none"
      role="img"
      aria-label="Network Topology & Packet Flow Diagram"
    >
      {/* Subtle architectural dots pattern */}
      <g fill={isDark ? '#334155' : '#E2DDD7'} opacity="0.45">
        {[120, 240, 360, 480, 600, 700].map((x) =>
          [110, 210, 310, 390].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />
          )),
        )}
      </g>

      {/* Bent Traveling Packet Connectors */}
      {links.map((link, idx) => {
        const src = nodeMap.get(link.from);
        const dst = nodeMap.get(link.to);
        if (!src || !dst) return null;

        const sameSide = Math.abs(src.cy - dst.cy) < 60 && links.length <= 3;

        return (
          <TravelingPacketConnector
            key={`${link.from}-${link.to}-${idx}`}
            id={`net-iso-path-${idx}`}
            x1={src.cx}
            y1={src.cy + 14}
            x2={dst.cx}
            y2={dst.cy + 14}
            label={link.label ?? link.protocol ?? 'packet'}
            isDark={isDark}
            isPlaying={isPlaying}
            speed={speed}
            reducedMotion={reducedMotion}
            delayIdx={idx}
            bent={sameSide || links.length <= 2}
          />
        );
      })}

      {/* Illustrated Isometric Actor Nodes */}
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
