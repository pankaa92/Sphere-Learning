import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Scene3DProps } from './EarthOrbit3D';

export function GravitySimulation3D({
  params,
  isPlaying,
  speed,
  showLabels,
  selectedId,
  onSelectObject,
}: Scene3DProps) {
  const planetGroupRef = useRef<THREE.Group>(null);
  const massRatio = params?.massRatio ?? 1.8;

  // Procedurally deform a spacetime mesh into a gravitational potential well
  const gridGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(10, 10, 36, 36);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const r = Math.sqrt(x * x + z * z);
      const depth = -massRatio / Math.sqrt(r * r + 0.55);
      pos.setY(i, depth - 0.3);
    }
    geo.computeVertexNormals();
    return geo;
  }, [massRatio]);

  const orbitPath = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      pts.push([Math.cos(a) * 2.8, -0.65, Math.sin(a) * 2.2]);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    if (!isPlaying || !planetGroupRef.current) return;
    planetGroupRef.current.rotation.y += delta * speed * 0.85;
  });

  return (
    <group>
      {/* Deformed Spacetime Grid */}
      <mesh geometry={gridGeometry}>
        <meshStandardMaterial
          color="#6366F1"
          wireframe
          transparent
          opacity={0.48}
        />
      </mesh>

      {/* Massive Central Body */}
      <mesh
        position={[0, -0.75, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectObject({
            id: 'gravity-core',
            title: 'Gravitational Mass Well',
            detail: 'Dense mass curves surrounding spacetime, bending orbital trajectories inward.',
          });
        }}
      >
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#EA580C"
          emissiveIntensity={1.1}
          roughness={0.35}
          wireframe={false}
        />
      </mesh>

      {/* Accretion / Horizon Ring */}
      <mesh position={[0, -0.75, 0]} rotation={[Math.PI / 2.2, 0.1, 0]}>
        <torusGeometry args={[1.15, 0.04, 16, 64]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.65} />
      </mesh>

      <Line points={orbitPath} color="#22D3EE" lineWidth={1.3} transparent opacity={0.55} />

      {/* Orbiting Test Body */}
      <group ref={planetGroupRef}>
        <group
          position={[2.8, -0.65, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectObject({
              id: 'orbiting-body',
              title: 'Orbiting Body',
              detail: 'Tangential velocity balances inward gravitational acceleration to sustain a closed orbit.',
            });
          }}
        >
          <mesh>
            <sphereGeometry args={[0.28, 24, 24]} />
            <meshStandardMaterial
              color="#38BDF8"
              roughness={0.45}
              emissive={selectedId === 'orbiting-body' ? '#22D3EE' : '#000000'}
              emissiveIntensity={0.4}
            />
          </mesh>
          {showLabels && (
            <Html distanceFactor={10} position={[0, 0.45, 0]} center>
              <div className="px-2 py-0.5 rounded bg-slate-900/85 text-cyan-300 border border-cyan-500/30 text-[10px] whitespace-nowrap pointer-events-none">
                Orbiting Mass
              </div>
            </Html>
          )}
        </group>
      </group>

      {showLabels && (
        <Html distanceFactor={10} position={[0, 0.35, 0]} center>
          <div className="px-2 py-0.5 rounded bg-slate-900/85 text-amber-300 border border-amber-500/30 text-[10px] font-semibold whitespace-nowrap pointer-events-none">
            Spacetime Well
          </div>
        </Html>
      )}
    </group>
  );
}
