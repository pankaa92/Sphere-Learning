import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Scene3DProps } from './EarthOrbit3D';

const PLANETS = [
  { id: 'mercury', name: 'Mercury', radius: 0.16, dist: 1.9, speed: 1.6, color: '#94A3B8', detail: 'Closest rocky planet with rapid 88-day orbit.' },
  { id: 'venus', name: 'Venus', radius: 0.24, dist: 2.55, speed: 1.15, color: '#FBBF24', detail: 'Dense CO2 atmosphere creating intense greenhouse heating.' },
  { id: 'earth', name: 'Earth', radius: 0.27, dist: 3.3, speed: 0.9, color: '#38BDF8', detail: 'Habitable zone world with liquid oceans and magnetic field.' },
  { id: 'mars', name: 'Mars', radius: 0.2, dist: 4.1, speed: 0.72, color: '#F97316', detail: 'Iron-oxide desert planet with thin CO2 atmosphere.' },
  { id: 'jupiter', name: 'Jupiter', radius: 0.52, dist: 5.3, speed: 0.44, color: '#D97706', detail: 'Gas giant whose immense gravity shapes the solar system.' },
  { id: 'saturn', name: 'Saturn', radius: 0.44, dist: 6.7, speed: 0.32, color: '#FDE68A', rings: true, detail: 'Ringed gas giant surrounded by icy orbital bands.' },
];

export function SolarSystem3D({
  isPlaying,
  speed,
  showLabels,
  selectedId,
  onSelectObject,
}: Scene3DProps) {
  const planetGroups = useRef<Array<THREE.Group | null>>([]);
  const sunRef = useRef<THREE.Mesh>(null);

  const orbitLines = useMemo(() => {
    return PLANETS.map((p) => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        pts.push([Math.cos(a) * p.dist, 0, Math.sin(a) * p.dist]);
      }
      return pts;
    });
  }, []);

  useFrame((_, delta) => {
    if (!isPlaying) return;
    const step = delta * speed;
    if (sunRef.current) sunRef.current.rotation.y += step * 0.25;
    planetGroups.current.forEach((grp, idx) => {
      if (grp) grp.rotation.y += step * PLANETS[idx].speed * 0.6;
    });
  });

  return (
    <group>
      {/* Sun Core + Corona */}
      <mesh
        ref={sunRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelectObject({
            id: 'sun',
            title: 'The Sun (G-Type Star)',
            detail: 'Contains 99.86% of the solar system mass, fusing hydrogen into helium.',
          });
        }}
      >
        <sphereGeometry args={[0.95, 36, 36]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#F97316"
          emissiveIntensity={1.6}
          roughness={0.4}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.12, 28, 28]} />
        <meshBasicMaterial color="#FBBF24" transparent opacity={0.18} side={THREE.BackSide} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={2.6} distance={28} color="#FDE68A" />

      {PLANETS.map((planet, idx) => (
        <group key={planet.id}>
          <Line points={orbitLines[idx]} color="#64748B" lineWidth={1} transparent opacity={0.35} />
          <group
            ref={(el) => {
              planetGroups.current[idx] = el;
            }}
            rotation={[0, idx * 1.1, 0]}
          >
            <group
              position={[planet.dist, 0, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectObject({
                  id: planet.id,
                  title: planet.name,
                  detail: planet.detail,
                });
              }}
            >
              <mesh>
                <sphereGeometry args={[planet.radius, 28, 28]} />
                <meshStandardMaterial
                  color={planet.color}
                  roughness={0.6}
                  metalness={0.1}
                  emissive={selectedId === planet.id ? '#22D3EE' : '#000000'}
                  emissiveIntensity={selectedId === planet.id ? 0.35 : 0}
                />
              </mesh>
              {planet.rings && (
                <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
                  <ringGeometry args={[planet.radius * 1.35, planet.radius * 2.15, 42]} />
                  <meshStandardMaterial
                    color="#E2E8F0"
                    side={THREE.DoubleSide}
                    transparent
                    opacity={0.75}
                    roughness={0.5}
                  />
                </mesh>
              )}
              {showLabels && (
                <Html distanceFactor={12} position={[0, planet.radius + 0.28, 0]} center>
                  <div className="px-1.5 py-0.5 rounded bg-slate-900/85 text-slate-100 border border-slate-700 text-[10px] whitespace-nowrap pointer-events-none">
                    {planet.name}
                  </div>
                </Html>
              )}
            </group>
          </group>
        </group>
      ))}
    </group>
  );
}
