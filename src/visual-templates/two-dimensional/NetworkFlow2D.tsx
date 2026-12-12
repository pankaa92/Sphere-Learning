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

  const items = nodes.slice(0, 6);
  const count = Math.max(items.length, 1);
  const cols = count <= 4 ? count : Math.ceil(count / 2);
  const nodeScale = count <= 3 ? 1.38 : count === 4 ? 1.24 : 1.14;

  const positioned = items.map((node, i) => {
    const col = count <= 4 ? i : i % cols;
    const row = count <= 4 ? 0 : Math.floor(i / cols);
    const defaultX =
      cols === 1
        ? 400
        : cols === 2
          ? col === 0
            ? 230
            : 570
          : cols === 3
            ? 135 + col * 265
            : 100 + col * 200;
    const defaultY = count <= 3 ? 138 : count === 4 ? (i % 2 === 0 ? 128 : 148) : 116 + row * 162;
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
  const vbH = Math.max(215, Math.ceil(maxY + bottomPad) - vbY);

  return (
    <svg
      key={restartKey}
      viewBox={`${vbX} ${vbY} ${vbRight - vbX} ${vbH}`}
      className="w-full h-full select-none"
      role="img"
      aria-label="Network Topology & Packet Flow Diagram"
    >
      {/* Subtle architectural dots pattern */}
      <g fill={isDark ? '#334155' : '#E2DDD7'} opacity="0.45">
        {[120, 240, 360, 480, 600, 700].map((x) =>
          [80, 150, 220, 290, 360].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />
          )),
        )}
      </g>

      {/* Bent Traveling Packet Connectors */}
      {links.map((link, idx) => {
        const src = nodeMap.get(link.from);
        const dst = nodeMap.get(link.to);
        if (!src || !dst) return null;

        const sameRow = Math.abs(src.cy - dst.cy) < 40 && count <= 4;

        return (
          <TravelingPacketConnector
            key={`${link.from}-${link.to}-${idx}`}
            id={`net-iso-path-${idx}`}
            x1={src.cx}
            y1={src.cy + 2}
            x2={dst.cx}
            y2={dst.cy + 2}
            label={link.label ?? link.protocol ?? 'packet'}
            isDark={isDark}
            isPlaying={isPlaying}
            speed={speed}
            reducedMotion={reducedMotion}
            delayIdx={idx}
            bent={sameRow}
            bendOffset={94}
            nodeOffset={Math.round(44 * nodeScale)}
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
            scale={nodeScale}
          />
        );
      })}
    </svg>
  );
}
