import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { SceneVisualData, TemplateId2D, VisualNode } from '../../types/lesson';
import { NeuralNetwork2D } from '../../visual-templates/two-dimensional/NeuralNetwork2D';
import { NetworkFlow2D } from '../../visual-templates/two-dimensional/NetworkFlow2D';
import { SatelliteSignal2D } from '../../visual-templates/two-dimensional/SatelliteSignal2D';
import { ProcessFlow2D } from '../../visual-templates/two-dimensional/ProcessFlow2D';
import { ComputerArchitecture2D } from '../../visual-templates/two-dimensional/ComputerArchitecture2D';
import { SecurityEncryption2D } from '../../visual-templates/two-dimensional/SecurityEncryption2D';
import { MathProcess2D } from '../../visual-templates/two-dimensional/MathProcess2D';
import { AlphabetBoard2D } from '../../visual-templates/two-dimensional/AlphabetBoard2D';
import { ArithmeticVisual2D } from '../../visual-templates/two-dimensional/ArithmeticVisual2D';

interface DiagramCanvas2DProps {
  templateId: TemplateId2D;
  visualData: SceneVisualData;
  isPlaying: boolean;
  speed: number;
  restartKey: number;
  reducedMotion: boolean;
  fallbackNotice?: string;
  sceneTitle?: string;
  sceneOrder?: number;
  totalScenes?: number;
}

export function DiagramCanvas2D({
  templateId,
  visualData,
  isPlaying,
  speed,
  restartKey,
  reducedMotion,
  fallbackNotice,
  sceneTitle,
  sceneOrder,
  totalScenes,
}: DiagramCanvas2DProps) {
  const { t } = useTranslation();
  const [selectedNode, setSelectedNode] = useState<VisualNode | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setTick(0);
    setSelectedNode(null);
  }, [restartKey, templateId, sceneOrder]);

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;
    const intervalMs = Math.max(400, Math.round(900 / speed));
    const timer = window.setInterval(() => {
      setTick((prev) => (prev + 1) % 24);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, speed, reducedMotion]);

  const props = {
    visualData,
    isPlaying,
    speed,
    restartKey,
    reducedMotion,
    selectedNodeId: selectedNode?.id ?? null,
    onSelectNode: setSelectedNode,
  };

  const renderTemplate = () => {
    switch (templateId) {
      case 'neural-network-2d':
        return <NeuralNetwork2D {...props} />;
      case 'network-flow-2d':
        return <NetworkFlow2D {...props} />;
      case 'satellite-signal-2d':
        return <SatelliteSignal2D {...props} />;
      case 'computer-architecture-2d':
        return <ComputerArchitecture2D {...props} />;
      case 'security-encryption-2d':
        return <SecurityEncryption2D {...props} />;
      case 'math-process-2d':
        return <MathProcess2D {...props} />;
      case 'alphabet-board-2d':
        return <AlphabetBoard2D {...props} />;
      case 'arithmetic-visual-2d':
        return <ArithmeticVisual2D {...props} />;
      case 'process-flow-2d':
      default:
        return <ProcessFlow2D {...props} />;
    }
  };

  // Build stage telemetry cards (either custom visualData.metrics or live contextual simulation counters)
  const stageMetrics: Array<{ label: string; value: string }> =
    visualData.metrics && visualData.metrics.length > 0
      ? visualData.metrics.slice(0, 4)
      : (() => {
          const nodeCount = visualData.nodes?.length ?? 4;
          const phaseTick = isPlaying && !reducedMotion ? tick : 0;
          if (templateId === 'neural-network-2d') {
            const inTok = 6 + (phaseTick % 7);
            const outTok = (phaseTick * 2) % 18;
            const lat = phaseTick === 0 ? 0 : 38 + (phaseTick % 8) * 14;
            return [
              { label: 'INPUT TOKENS', value: String(inTok) },
              { label: 'OUTPUT TOKENS', value: String(outTok) },
              { label: 'LATENCY', value: `${lat} ms` },
              { label: 'LAYERS', value: String(nodeCount) },
            ];
          }
          if (templateId === 'network-flow-2d') {
            const pkts = phaseTick + 1;
            const rtt = 18 + (phaseTick % 5) * 6;
            return [
              { label: 'PACKETS', value: String(pkts) },
              { label: 'HOPS', value: String(Math.max(2, nodeCount)) },
              { label: 'RTT LATENCY', value: `${rtt} ms` },
              { label: 'MODE', value: isPlaying ? 'STREAMING' : 'PAUSED' },
            ];
          }
          if (templateId === 'security-encryption-2d') {
            return [
              { label: 'HANDSHAKE', value: phaseTick > 1 ? 'VERIFIED' : 'CHECKING' },
              { label: 'CIPHER', value: 'AES-256' },
              { label: 'LATENCY', value: `${12 + (phaseTick % 4) * 3} ms` },
              { label: 'GATES', value: String(nodeCount) },
            ];
          }
          if (templateId === 'alphabet-board-2d') {
            return [
              { label: 'TILES', value: String(nodeCount) },
              { label: 'ACTIVE TILE', value: `${(phaseTick % Math.max(nodeCount, 1)) + 1}/${nodeCount}` },
              { label: 'MODE', value: 'INTERACTIVE' },
              { label: 'STATUS', value: isPlaying ? 'CYCLING' : 'PAUSED' },
            ];
          }
          if (templateId === 'arithmetic-visual-2d') {
            return [
              { label: 'VISUAL', value: 'BLOCKS + LINE' },
              { label: 'CONCEPTS', value: String(nodeCount) },
              { label: 'STEP', value: `${(phaseTick % 4) + 1}/4` },
              { label: 'STATUS', value: isPlaying ? 'ANIMATING' : 'PAUSED' },
            ];
          }
          return [
            { label: 'ACTIVE NODES', value: String(nodeCount) },
            { label: 'STAGE CYCLE', value: `${(phaseTick % Math.max(nodeCount, 1)) + 1}/${nodeCount}` },
            { label: 'STEP TIME', value: `${16 + (phaseTick % 6) * 8} ms` },
            { label: 'STATUS', value: isPlaying ? 'RUNNING' : 'PAUSED' },
          ];
        })();

  const phaseBadge = !isPlaying ? 'PAUSED' : tick < 2 ? 'SETUP' : 'ACTIVE';

  return (
    <div className="relative w-full h-full flex flex-col justify-between bg-white dark:bg-[#0B1020] rounded-2xl overflow-hidden border border-[#E8E5E2] dark:border-slate-800 shadow-[0_8px_28px_-6px_rgba(25,25,25,0.06)] dark:shadow-none">
      {fallbackNotice && (
        <div className="px-4 py-2 text-xs text-[#F05A0A] dark:text-amber-300 bg-[#FFF0E5] dark:bg-amber-500/10 border-b border-[#E8E5E2] dark:border-amber-500/20">
          {fallbackNotice}
        </div>
      )}

      {/* Top Stage Header + Live Telemetry Tiles */}
      <div className="px-3.5 sm:px-5 pt-3 sm:pt-3.5 pb-1 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3">
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded-md font-mono-tech font-semibold text-[10px] tracking-wider bg-[#FFF0E5] text-[#F05A0A] dark:bg-indigo-500/20 dark:text-cyan-300">
              {phaseBadge}
            </span>
            {sceneOrder && totalScenes && (
              <span className="text-[#707987] dark:text-slate-400 font-medium tabular-nums">
                {t('player.sceneLabel', { current: sceneOrder, total: totalScenes })}
              </span>
            )}
          </div>
          {sceneTitle && (
            <h2 className="font-display text-sm sm:text-lg font-bold text-[#191919] dark:text-slate-100 line-clamp-2 lg:truncate">
              {sceneTitle}
            </h2>
          )}
        </div>

        {/* Live Telemetry Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 shrink-0">
          {stageMetrics.map((m, idx) => (
            <div
              key={idx}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#FAF8F5] dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-700/80 min-w-[76px]"
            >
              <p className="text-[9px] sm:text-[9.5px] font-semibold tracking-wider text-[#89909B] dark:text-slate-400 uppercase truncate">
                {m.label}
              </p>
              <p className="text-xs sm:text-sm font-bold font-mono-tech tabular-nums text-[#191919] dark:text-slate-100 mt-0.5 truncate">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Isometric SVG Visual Canvas */}
      <div className="flex-1 min-h-[290px] sm:min-h-[370px] md:min-h-[430px] px-1.5 sm:px-3 py-1 flex items-center justify-center">
        {renderTemplate()}
      </div>

      {/* Interactive Node Inspector Strip */}
      <div className="px-4 py-2.5 border-t border-[#E8E5E2] dark:border-slate-800 bg-[#FAF8F5] dark:bg-[#141C30]/85 flex flex-wrap items-center justify-between gap-2 text-xs">
        {selectedNode ? (
          <div className="flex items-center gap-2 text-[#191919] dark:text-slate-100">
            <span className="font-semibold text-[#F05A0A] dark:text-cyan-300">
              {selectedNode.label}:
            </span>
            <span className="text-[#707987] dark:text-slate-300">
              {selectedNode.description ?? selectedNode.sublabel ?? 'Active system component'}
            </span>
          </div>
        ) : (
          <span className="text-[#89909B] dark:text-slate-400">
            {t('player.clickNodeHint')}
          </span>
        )}
      </div>
    </div>
  );
}
