import React, { Component, Suspense, lazy, useState } from 'react';
import { Box } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { SceneVisualData, TemplateId2D, TemplateId3D, VisualTemplateId } from '../../types/lesson';
import { resolveApprovedTemplate } from '../../visual-templates/registry/templateRegistry';
import { DiagramCanvas2D } from '../animation-2d/DiagramCanvas2D';

const LazySimulationCanvas3D = lazy(() => import('../simulation-3d/SimulationCanvas3D'));

class ThreeDErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface HybridVisualEngineProps {
  sceneId: string;
  sceneTitle?: string;
  sceneOrder?: number;
  totalScenes?: number;
  templateId: VisualTemplateId;
  visualData: SceneVisualData;
  isPlaying: boolean;
  speed: number;
  restartKey: number;
  reducedMotion: boolean;
}

export function HybridVisualEngine({
  sceneId,
  sceneTitle,
  sceneOrder,
  totalScenes,
  templateId,
  visualData,
  isPlaying,
  speed,
  restartKey,
  reducedMotion,
}: HybridVisualEngineProps) {
  const { t } = useTranslation();
  const [force2DFallback, setForce2DFallback] = useState(false);

  const { definition, sanitizedData } = resolveApprovedTemplate(templateId, visualData);
  const show3D = definition.visualType === '3d' && !force2DFallback;

  const fallback2DView = (
    <DiagramCanvas2D
      templateId={definition.mobileFallbackTemplate as TemplateId2D}
      visualData={sanitizedData}
      isPlaying={isPlaying}
      speed={speed}
      restartKey={restartKey}
      reducedMotion={reducedMotion}
      sceneTitle={sceneTitle}
      sceneOrder={sceneOrder}
      totalScenes={totalScenes}
      fallbackNotice={
        definition.visualType === '3d' ? t('player.threeDControls.webglFallbackNotice') : undefined
      }
    />
  );

  if (!show3D) {
    return (
      <div className="relative w-full h-full">
        {definition.visualType === '3d' && (
          <button
            type="button"
            onClick={() => setForce2DFallback(false)}
            className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-xs font-medium transition-colors shadow-sm"
          >
            <Box className="w-3.5 h-3.5" />
            <span>{t('player.threeDControls.use3DView')}</span>
          </button>
        )}
        {definition.visualType === '2d' ? (
          <DiagramCanvas2D
            templateId={definition.id as TemplateId2D}
            visualData={sanitizedData}
            isPlaying={isPlaying}
            speed={speed}
            restartKey={restartKey}
            reducedMotion={reducedMotion}
            sceneTitle={sceneTitle}
            sceneOrder={sceneOrder}
            totalScenes={totalScenes}
          />
        ) : (
          fallback2DView
        )}
      </div>
    );
  }

  return (
    <ThreeDErrorBoundary key={sceneId} fallback={fallback2DView}>
      <Suspense
        fallback={
          <div className="w-full h-full min-h-[360px] rounded-xl bg-[#070B18] border border-[#E8E5E2] dark:border-slate-800 flex flex-col items-center justify-center gap-3 text-slate-300">
            <div className="w-9 h-9 rounded-full border-2 border-[#F05A0A] dark:border-cyan-400 border-t-transparent animate-spin" />
            <span className="text-xs font-medium tracking-wide">Loading 3D Simulation...</span>
          </div>
        }
      >
        <LazySimulationCanvas3D
          templateId={definition.id as TemplateId3D}
          visualData={sanitizedData}
          isPlaying={isPlaying}
          speed={speed}
          restartKey={restartKey}
          reducedMotion={reducedMotion}
          onRequest2DFallback={() => setForce2DFallback(true)}
        />
      </Suspense>
    </ThreeDErrorBoundary>
  );
}
