import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, Stars } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { RotateCcw, Tag, Layers } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { SceneVisualData, TemplateId3D } from '../../types/lesson';
import { detectWebGLStatus } from './proceduralTextures';
import { EarthOrbit3D } from '../../visual-templates/three-dimensional/EarthOrbit3D';
import { SolarSystem3D } from '../../visual-templates/three-dimensional/SolarSystem3D';
import { MolecularStructure3D } from '../../visual-templates/three-dimensional/MolecularStructure3D';
import { GravitySimulation3D } from '../../visual-templates/three-dimensional/GravitySimulation3D';
import { EarthRotation3D } from '../../visual-templates/three-dimensional/EarthRotation3D';

interface SimulationCanvas3DProps {
  templateId: TemplateId3D;
  visualData: SceneVisualData;
  isPlaying: boolean;
  speed: number;
  restartKey: number;
  reducedMotion: boolean;
  onRequest2DFallback: () => void;
}

export default function SimulationCanvas3D({
  templateId,
  visualData,
  isPlaying,
  speed,
  restartKey,
  reducedMotion,
  onRequest2DFallback,
}: SimulationCanvas3DProps) {
  const { t } = useTranslation();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [selectedInfo, setSelectedInfo] = useState<{
    id: string;
    title: string;
    detail: string;
  } | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const webglStatus = useMemo(() => detectWebGLStatus(), []);

  useEffect(() => {
    if (!webglStatus.available) {
      onRequest2DFallback();
    }
  }, [webglStatus.available, onRequest2DFallback]);

  const handleResetCamera = useCallback(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, []);

  useEffect(() => {
    handleResetCamera();
  }, [restartKey, templateId, handleResetCamera]);

  if (!webglStatus.available || contextLost) {
    return (
      <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-6 text-center bg-[#0B1020] text-slate-200 rounded-xl border border-slate-800">
        <p className="text-sm mb-3">{t('player.threeDControls.webglFallbackNotice')}</p>
        <button
          type="button"
          onClick={onRequest2DFallback}
          className="px-4 py-2 text-xs font-medium rounded-lg bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white transition-colors"
        >
          {t('player.threeDControls.use2DFallback')}
        </button>
      </div>
    );
  }

  const cameraPos: [number, number, number] =
    templateId === 'solar-system-3d'
      ? [0, 6.2, 10.5]
      : templateId === 'gravity-simulation-3d'
        ? [0, 3.8, 7.2]
        : [0, 2.2, 6.2];

  const effectivePlaying = isPlaying && !reducedMotion;

  return (
    <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px] md:min-h-[420px] rounded-xl overflow-hidden bg-[#070B18] border border-[#E8E5E2] dark:border-slate-800">
      <Canvas
        dpr={webglStatus.isSoftwareGl ? 1 : [1, 2]}
        camera={{ position: cameraPos, fov: 45, near: 0.1, far: 120 }}
        gl={{
          antialias: !webglStatus.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          const canvasEl = gl.domElement;
          canvasEl.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          canvasEl.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <color attach="background" args={['#070B18']} />
        <ambientLight intensity={0.35} />
        <hemisphereLight args={['#BAE6FD', '#0F172A', 0.55]} />
        <directionalLight position={[6, 8, 6]} intensity={1.35} color="#FFFDF7" />
        <Environment preset="studio" environmentIntensity={0.35} />

        {!webglStatus.isSoftwareGl && (
          <Stars radius={45} depth={30} count={900} factor={2.5} saturation={0.2} fade />
        )}

        {templateId === 'earth-orbit-3d' && (
          <EarthOrbit3D
            params={visualData.threeDParams}
            isPlaying={effectivePlaying}
            speed={speed}
            showLabels={showLabels}
            selectedId={selectedInfo?.id ?? null}
            onSelectObject={setSelectedInfo}
          />
        )}
        {templateId === 'solar-system-3d' && (
          <SolarSystem3D
            params={visualData.threeDParams}
            isPlaying={effectivePlaying}
            speed={speed}
            showLabels={showLabels}
            selectedId={selectedInfo?.id ?? null}
            onSelectObject={setSelectedInfo}
          />
        )}
        {templateId === 'molecular-structure-3d' && (
          <MolecularStructure3D
            params={visualData.threeDParams}
            isPlaying={effectivePlaying}
            speed={speed}
            showLabels={showLabels}
            selectedId={selectedInfo?.id ?? null}
            onSelectObject={setSelectedInfo}
          />
        )}
        {templateId === 'gravity-simulation-3d' && (
          <GravitySimulation3D
            params={visualData.threeDParams}
            isPlaying={effectivePlaying}
            speed={speed}
            showLabels={showLabels}
            selectedId={selectedInfo?.id ?? null}
            onSelectObject={setSelectedInfo}
          />
        )}
        {templateId === 'earth-rotation-3d' && (
          <EarthRotation3D
            params={visualData.threeDParams}
            isPlaying={effectivePlaying}
            speed={speed}
            showLabels={showLabels}
            selectedId={selectedInfo?.id ?? null}
            onSelectObject={setSelectedInfo}
          />
        )}

        <OrbitControls
          ref={controlsRef}
          enableDamping={!webglStatus.isSoftwareGl}
          dampingFactor={0.06}
          minDistance={2.5}
          maxDistance={22}
        />
      </Canvas>

      {/* Top-Left Selected Annotation Callout (solid dark surface, no backdrop-blur over WebGL) */}
      {selectedInfo && (
        <div className="absolute top-3 left-3 right-3 sm:right-auto sm:max-w-xs px-3.5 py-2.5 rounded-lg bg-[#0B1020]/92 border border-cyan-500/40 text-slate-100 text-xs shadow-lg">
          <div className="flex items-center justify-between gap-3 mb-1">
            <span className="font-semibold text-cyan-300">{selectedInfo.title}</span>
            <button
              type="button"
              onClick={() => setSelectedInfo(null)}
              className="text-slate-400 hover:text-white text-xs min-h-[28px] min-w-[28px] flex items-center justify-center"
              aria-label="Close annotation"
            >
              ✕
            </button>
          </div>
          <p className="text-slate-300 leading-relaxed">{selectedInfo.detail}</p>
        </div>
      )}

      {/* Compact Bottom 3D Overlay Bar */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex flex-wrap items-center justify-between gap-2 px-2.5 sm:px-3 py-2 rounded-lg bg-[#0B1020]/90 border border-slate-700/80 text-xs text-slate-200">
        <span className="text-slate-400 hidden sm:inline">
          {t('player.threeDControls.orbitHint')}
        </span>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto justify-end sm:ml-auto">
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 min-h-[36px] sm:min-h-0 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors whitespace-nowrap"
          >
            <Tag className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              {showLabels
                ? t('player.threeDControls.showLabels')
                : t('player.threeDControls.hideLabels')}
            </span>
          </button>

          <button
            type="button"
            onClick={handleResetCamera}
            className="inline-flex items-center gap-1.5 px-2.5 min-h-[36px] sm:min-h-0 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
            <span>{t('player.threeDControls.resetCamera')}</span>
          </button>

          <button
            type="button"
            onClick={onRequest2DFallback}
            className="inline-flex items-center gap-1.5 px-2.5 min-h-[36px] sm:min-h-0 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t('player.threeDControls.use2DFallback')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
