import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Scene3DProps } from './EarthOrbit3D';
import { createCloudCanvasTexture, createEarthCanvasTexture } from '../../engines/simulation-3d/proceduralTextures';

export function EarthRotation3D({
  params,
  isPlaying,
  speed,
  showLabels,
  selectedId,
  onSelectObject,
}: Scene3DProps) {
  const spinGroupRef = useRef<THREE.Group>(null);
  const earthTex = useMemo(() => createEarthCanvasTexture(true), []);
  const cloudTex = useMemo(() => createCloudCanvasTexture(), []);

  useEffect(() => {
    return () => {
      earthTex.dispose();
      cloudTex.dispose();
    };
  }, [earthTex, cloudTex]);

  const tiltRad = THREE.MathUtils.degToRad(params?.axialTiltDeg ?? 23.4);

  useFrame((_, delta) => {
    if (!isPlaying || !spinGroupRef.current) return;
    spinGroupRef.current.rotation.y += delta * speed * 0.45;
  });

  const markers: Array<{ id: string; title: string; detail: string; pos: [number, number, number] }> = [
    { id: 'gps-nav', title: 'Aviation & Marine', detail: 'Continuous 3D GPS positioning across oceans and airways.', pos: [1.1, 0.85, 0.9] },
    { id: 'grid-sync', title: 'Power Grid Sync', detail: 'Atomic GPS timestamps synchronize national power substations.', pos: [-1.2, 0.6, 0.85] },
    { id: 'mobile-map', title: 'Urban Navigation', detail: 'Turn-by-turn routing on billions of smartphones.', pos: [0.3, -0.5, 1.55] },
  ];

  return (
    <group>
      {/* Directional sunlight coming from +X */}
      <directionalLight position={[8, 2, 3]} intensity={2.2} color="#FFFBEB" />

      <group rotation={[0, 0, -tiltRad]}>
        {/* Axial rotation axis pole */}
        <Line
          points={[
            [0, -2.25, 0],
            [0, 2.25, 0],
          ]}
          color="#22D3EE"
          lineWidth={1.5}
          transparent
          opacity={0.7}
        />

        <group ref={spinGroupRef}>
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              onSelectObject({
                id: 'earth-rot',
                title: 'Tilted Earth (23.4° Axis)',
                detail: 'Earth rotates eastward once every 23h 56m while orbiting under navigation & weather satellites.',
              });
            }}
          >
            <sphereGeometry args={[1.65, 42, 42]} />
            <meshStandardMaterial
              map={earthTex}
              roughness={0.62}
              metalness={0.08}
              emissive={selectedId === 'earth-rot' ? '#0891B2' : '#000000'}
              emissiveIntensity={0.2}
            />
          </mesh>

          <mesh>
            <sphereGeometry args={[1.69, 36, 36]} />
            <meshStandardMaterial map={cloudTex} transparent depthWrite={false} opacity={0.65} />
          </mesh>

          {/* Surface Application Beacons */}
          {markers.map((m) => (
            <group
              key={m.id}
              position={m.pos}
              onClick={(e) => {
                e.stopPropagation();
                onSelectObject({ id: m.id, title: m.title, detail: m.detail });
              }}
            >
              <mesh>
                <sphereGeometry args={[0.075, 14, 14]} />
                <meshBasicMaterial color={selectedId === m.id ? '#F59E0B' : '#22D3EE'} />
              </mesh>
              {showLabels && (
                <Html distanceFactor={9} position={[0, 0.2, 0]} center>
                  <div className="px-2 py-0.5 rounded bg-slate-900/85 text-cyan-300 border border-cyan-500/30 text-[10px] whitespace-nowrap pointer-events-none">
                    {m.title}
                  </div>
                </Html>
              )}
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}
