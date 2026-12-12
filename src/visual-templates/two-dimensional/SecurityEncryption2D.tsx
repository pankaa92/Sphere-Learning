import React from 'react';
import type { Template2DProps } from './NeuralNetwork2D';
import { useTheme } from '../../contexts/ThemeContext';
import { IsometricActorNode, TravelingPacketConnector } from './IsometricActors';

export function SecurityEncryption2D({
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
    { id: 'plain', label: 'Client', sublabel: 'Request payload', role: 'input' as const, x: 135, y: 225 },
    { id: 'key', label: 'TLS & Keys', sublabel: 'Encrypt', role: 'security' as const, x: 390, y: 165 },
    { id: 'verify', label: 'Signature', sublabel: 'Integrity', role: 'core' as const, x: 390, y: 315 },
    { id: 'cipher', label: 'Protected Host', sublabel: 'Verified', role: 'output' as const, x: 660, y: 225 },
  ];

  const positioned = nodes.slice(0, 6).map((n, idx) => ({
    ...n,
    cx: n.x ?? 140 + (idx * 520) / Math.max(nodes.length - 1, 1),
    cy: n.y ?? (idx % 2 === 0 ? 225 : 165),
  }));

  const nodeMap = new Map(positioned.map((n) => [n.id, n]));
  const links =
    visualData.links && visualData.links.length > 0
      ? visualData.links
      : positioned.slice(0, -1).map((n, idx) => ({
          from: n.id,
          to: positioned[idx + 1].id,
          label: idx === 0 ? 'Encrypt' : 'Verify',
        }));

  const nodeScale = positioned.length <= 4 ? 1.26 : 1.16;
  const hasBubble = positioned.some((n) => n.role === 'input' && Boolean(n.sublabel));
  const minX = Math.min(...positioned.map((n) => n.cx));
  const maxX = Math.max(...positioned.map((n) => n.cx));
  const minY = Math.min(...positioned.map((n) => n.cy));
  const maxY = Math.max(...positioned.map((n) => n.cy));
  const vbX = Math.max(0, Math.floor(minX - 96));
  const vbRight = Math.min(800, Math.ceil(maxX + 96));
  const vbY = Math.max(0, Math.floor(Math.min(54, minY - (hasBubble ? 105 : 75))));
  const vbH = Math.max(320, Math.ceil(Math.max(396, maxY + 95)) - vbY);

  return (
    <svg
      key={restartKey}
      viewBox={`${vbX} ${vbY} ${vbRight - vbX} ${vbH}`}
      className="w-full h-full select-none"
      role="img"
      aria-label="Security and Encryption Flow Diagram"
    >
      {/* Security Boundary Zone */}
      <rect
        x="245"
        y="65"
        width="305"
        height="325"
        rx="20"
        className="fill-[#FFF0E5]/55 dark:fill-emerald-500/8 stroke-[#F05A0A]/30 dark:stroke-emerald-500/30"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text
        x="398"
        y="88"
        textAnchor="middle"
        className="fill-[#F05A0A] dark:fill-emerald-400 text-[10.5px] font-mono-tech font-semibold tracking-wider"
      >
        TRUST BOUNDARY
      </text>

      {links.map((link, idx) => {
        const src = nodeMap.get(link.from);
        const dst = nodeMap.get(link.to);
        if (!src || !dst) return null;

        return (
          <TravelingPacketConnector
            key={`${link.from}-${link.to}-${idx}`}
            id={`sec-iso-path-${idx}`}
            x1={src.cx}
            y1={src.cy + 4}
            x2={dst.cx}
            y2={dst.cy + 4}
            label={link.label ?? 'signed'}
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
