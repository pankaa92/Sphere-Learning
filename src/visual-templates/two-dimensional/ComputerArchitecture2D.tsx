import React from 'react';
import type { Template2DProps } from './NeuralNetwork2D';
import { useTheme } from '../../contexts/ThemeContext';
import { IsometricActorNode, TravelingPacketConnector } from './IsometricActors';

export function ComputerArchitecture2D({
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

  const defaultNodes = [
    { id: 'cu', label: 'Control Unit', sublabel: 'Fetch & Decode', role: 'core' as const, x: 200, y: 155 },
    { id: 'alu', label: 'ALU', sublabel: 'Math & Logic', role: 'process' as const, x: 405, y: 155 },
    { id: 'reg', label: 'Registers', sublabel: 'Fast State', role: 'storage' as const, x: 300, y: 295 },
    { id: 'cache', label: 'L1 / L2 Cache', sublabel: 'SRAM Buffer', role: 'storage' as const, x: 635, y: 165 },
    { id: 'ram', label: 'Main Memory', sublabel: 'RAM & Code', role: 'input' as const, x: 635, y: 330 },
  ];

  const nodes =
    visualData.nodes && visualData.nodes.length >= 3
      ? visualData.nodes.slice(0, 6).map((n, i) => ({
          ...n,
          cx: n.x ?? defaultNodes[i % defaultNodes.length].x,
          cy: n.y ?? defaultNodes[i % defaultNodes.length].y,
        }))
      : defaultNodes.map((n) => ({ ...n, cx: n.x, cy: n.y }));

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const links =
    visualData.links && visualData.links.length > 0
      ? visualData.links
      : nodes.slice(0, -1).map((n, i) => ({
          from: n.id,
          to: nodes[i + 1].id,
          label: i === 0 ? 'OpCode' : i === 1 ? 'Bus' : 'Data',
        }));

  const nodeScale = nodes.length <= 4 ? 1.24 : 1.15;
  const minX = Math.min(78, ...nodes.map((n) => n.cx));
  const maxX = Math.max(488, ...nodes.map((n) => n.cx));
  const minY = Math.min(58, ...nodes.map((n) => n.cy));
  const maxY = Math.max(...nodes.map((n) => n.cy));
  const vbX = Math.max(0, Math.floor(minX - 70));
  const vbRight = Math.min(800, Math.ceil(maxX + 95));
  const vbY = Math.max(0, Math.floor(Math.min(50, minY - 82)));
  const vbH = Math.max(320, Math.ceil(maxY + 95) - vbY);

  return (
    <svg
      key={restartKey}
      viewBox={`${vbX} ${vbY} ${vbRight - vbX} ${vbH}`}
      className="w-full h-full select-none"
      role="img"
      aria-label="Computer Architecture Block Diagram"
    >
      {/* Subtle Silicon Die Frame */}
      <rect
        x="78"
        y="65"
        width="410"
        height="305"
        rx="18"
        className="fill-[#FAF8F5]/75 dark:fill-indigo-500/8 stroke-[#E8E5E2] dark:stroke-indigo-500/30"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text
        x="98"
        y="90"
        className="fill-[#89909B] dark:fill-indigo-300 text-[10.5px] font-mono-tech font-semibold tracking-wider"
      >
        SYSTEM COMPUTE CORE
      </text>

      {/* Signal Links with Traveling Packet Pills */}
      {links.map((link, idx) => {
        const src = nodeMap.get(link.from);
        const dst = nodeMap.get(link.to);
        if (!src || !dst) return null;
        return (
          <TravelingPacketConnector
            key={`${link.from}-${link.to}-${idx}`}
            id={`cpu-iso-path-${idx}`}
            x1={src.cx}
            y1={src.cy + 4}
            x2={dst.cx}
            y2={dst.cy + 4}
            label={link.label ?? 'bus'}
            isDark={isDark}
            isPlaying={isPlaying}
            speed={speed}
            reducedMotion={reducedMotion}
            delayIdx={idx}
            bent={false}
            nodeOffset={Math.round(44 * nodeScale)}
          />
        );
      })}

      {/* Isometric Hardware Blocks */}
      {nodes.map((node) => {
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
