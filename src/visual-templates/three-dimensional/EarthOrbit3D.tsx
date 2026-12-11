import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { ThreeDParams } from '../../types/lesson';
import { createCloudCanvasTexture, createEarthCanvasTexture } from '../../engines/simulation-3d/proceduralTextures';

export interface Scene3DProps {
  params?: ThreeDParams;
  isPlaying: boolean;
  speed: number;
  showLabels: boolean;
  selectedId: string | null;
  onSelectObject: (info: { id: string; title: string; detail: string }) => void;
}

function CompositeSatellite({
  position,
  color,
  highlighted,
  onClick,
  label,
  showLabels,
}: {
  position: [number, number, number];
  color: string;
  highlighted: boolean;
  onClick: () => void;
  label: string;
  showLabels: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) {
      ref.current.lookAt(0, 0, 0);
    }
  });

  return (
    <group ref={ref} position={position} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      {/* Gold foil main bus */}
      <mesh>
        <boxGeometry args={[0.24, 0.24, 0.3]} />
        <meshStandardMaterial
          color={highlighted ? '#22D3EE' : '#F59E0B'}
          metalness={0.75}
          roughness={0.25}
          emissive={highlighted ? '#22D3EE' : '#000000'}
          emissiveIntensity={highlighted ? 0.35 : 0}
        />
      </mesh>
      {/* Left & Right Solar Array Wings */}
      <mesh position={[-0.45, 0, 0]}>
        <boxGeometry args={[0.52, 0.02, 0.2]} />
        <meshStandardMaterial color="#1D4ED8" metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh position={[0.45, 0, 0]}>
        <boxGeometry args={[0.52, 0.02, 0.2]} />
        <meshStandardMaterial color="#1D4ED8" metalness={0.5} roughness={0.2} />
      </mesh>
      {/* Solar wing connecting boom */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.38, 8]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Parabolic Antenna Dish facing Earth (+Z after lookAt) */}
      <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.14, 0.09, 14, 1, true]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      {/* Signal emitter tip */}
      <mesh position={[0, 0, 0.27]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshBasicMaterial color="#22D3EE" />
      </mesh>
      {showLabels && (
        <Html distanceFactor={10} position={[0, 0.32, 0]} center>
          <div className="px-2 py-0.5 rounded bg-slate-900/85 text-cyan-300 border border-cyan-500/30 text-[10px] font-medium whitespace-nowrap pointer-events-none">
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}

export function EarthOrbit3D({
  params,
  isPlaying,
  speed,
  showLabels,
  selectedId,
  onSelectObject,
}: Scene3DProps) {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const orbitGroupsRef = useRef<Array<THREE.Group | null>>([]);

  const earthTex = useMemo(() => createEarthCanvasTexture(true), []);
  const cloudTex = useMemo(() => createCloudCanvasTexture(), []);

  useEffect(() => {
    return () => {
      earthTex.dispose();
      cloudTex.dispose();
    };
  }, [earthTex, cloudTex]);

  const satCount = Math.min(Math.max(params?.orbitCount ?? 4, 2), 6);
  const orbits = useMemo(() => {
    const tilts: Array<[number, number, number]> = [
      [0.35, 0.2, 0],
      [-0.45, 0.9, 0.2],
      [0.7, -0.6, -0.25],
      [-0.25, -1.1, 0.35],
      [0.5, 1.4, -0.1],
      [-0.6, 0.1, 0.45],
    ];
    return Array.from({ length: satCount }, (_, i) => {
      const radius = 2.6 + (i % 2) * 0.45;
      const pts: [number, number, number][] = [];
      for (let a = 0; a <= 64; a++) {
        const theta = (a / 64) * Math.PI * 2;
        pts.push([Math.cos(theta) * radius, 0, Math.sin(theta) * radius]);
      }
      return {
        id: `sat-${i + 1}`,
        label: params?.labels?.[i]?.title ?? `Satellite ${i + 1}`,
        detail:
          params?.labels?.[i]?.detail ??
          'Orbital relay broadcasting synchronized timing & telemetry signals toward Earth.',
        radius,
        tilt: tilts[i % tilts.length],
        pts,
        phase: (i * Math.PI * 2) / satCount,
      };
    });
  }, [satCount, params?.labels]);

  useFrame((_, delta) => {
    if (!isPlaying) return;
    const step = delta * speed;
    if (earthRef.current) earthRef.current.rotation.y += step * 0.22;
    if (cloudsRef.current) cloudsRef.current.rotation.y += step * 0.28;
    orbitGroupsRef.current.forEach((grp, idx) => {
      if (grp) grp.rotation.y += step * (0.45 + idx * 0.06);
    });
  });

  return (
    <group>
      {/* Earth Globe */}
      <mesh
        ref={earthRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelectObject({
            id: 'earth',
            title: 'Planet Earth',
            detail: 'Reference geoid rotating beneath the orbital satellite constellation.',
          });
        }}
      >
        <sphereGeometry args={[1.45, 42, 42]} />
        <meshStandardMaterial
          map={earthTex}
          roughness={0.65}
          metalness={0.08}
          emissive={selectedId === 'earth' ? '#0891B2' : '#000000'}
          emissiveIntensity={selectedId === 'earth' ? 0.2 : 0}
        />
      </mesh>

      {/* Cloud Layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.49, 36, 36]} />
        <meshStandardMaterial map={cloudTex} transparent depthWrite={false} opacity={0.75} />
      </mesh>

      {/* Atmospheric Rim Halo */}
      <mesh>
        <sphereGeometry args={[1.56, 32, 32]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>

      {showLabels && (
        <Html distanceFactor={10} position={[0, 1.85, 0]} center>
          <div className="px-2.5 py-0.5 rounded bg-slate-900/85 text-slate-100 border border-indigo-400/30 text-[11px] font-semibold whitespace-nowrap pointer-events-none">
            Earth
          </div>
        </Html>
      )}

      {/* Orbital Rings & Composite Satellites */}
      {orbits.map((orb, idx) => (
        <group key={orb.id} rotation={orb.tilt}>
          {(params?.showOrbits ?? true) && (
            <Line points={orb.pts} color="#6366F1" lineWidth={1.2} transparent opacity={0.45} />
          )}
          <group
            ref={(el) => {
              orbitGroupsRef.current[idx] = el;
            }}
            rotation={[0, orb.phase, 0]}
          >
            <CompositeSatellite
              position={[orb.radius, 0, 0]}
              color="#E2E8F0"
              highlighted={selectedId === orb.id}
              label={orb.label}
              showLabels={showLabels}
              onClick={() =>
                onSelectObject({
                  id: orb.id,
                  title: orb.label,
                  detail: orb.detail,
                })
              }
            />
          </group>
        </group>
      ))}
    </group>
  );
}
