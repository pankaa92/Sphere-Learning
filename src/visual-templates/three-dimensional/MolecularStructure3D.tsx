import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Scene3DProps } from './EarthOrbit3D';

interface AtomSpec {
  id: string;
  symbol: string;
  color: string;
  radius: number;
  pos: [number, number, number];
  detail: string;
}

export function MolecularStructure3D({
  params,
  isPlaying,
  speed,
  showLabels,
  selectedId,
  onSelectObject,
}: Scene3DProps) {
  const moleculeRef = useRef<THREE.Group>(null);
  const formula = (params?.moleculeFormula ?? 'H2O').toUpperCase();

  const { atoms, bonds } = useMemo(() => {
    if (formula.includes('CH4')) {
      const a: AtomSpec[] = [
        { id: 'c1', symbol: 'C', color: '#475569', radius: 0.55, pos: [0, 0, 0], detail: 'Central Carbon atom forming 4 covalent sp3 bonds.' },
        { id: 'h1', symbol: 'H', color: '#38BDF8', radius: 0.32, pos: [0, 1.35, 0], detail: 'Hydrogen vertex (109.5° tetrahedral angle).' },
        { id: 'h2', symbol: 'H', color: '#38BDF8', radius: 0.32, pos: [1.28, -0.45, 0], detail: 'Hydrogen vertex bonded to carbon.' },
        { id: 'h3', symbol: 'H', color: '#38BDF8', radius: 0.32, pos: [-0.64, -0.45, 1.1], detail: 'Hydrogen vertex bonded to carbon.' },
        { id: 'h4', symbol: 'H', color: '#38BDF8', radius: 0.32, pos: [-0.64, -0.45, -1.1], detail: 'Hydrogen vertex bonded to carbon.' },
      ];
      return { atoms: a, bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] };
    }
    // Default H2O / Polar molecule
    const a: AtomSpec[] = [
      { id: 'o1', symbol: 'O (Oxygen)', color: '#EF4444', radius: 0.62, pos: [0, 0.3, 0], detail: 'Electronegative Oxygen core pulling shared electrons closer.' },
      { id: 'h1', symbol: 'H+', color: '#38BDF8', radius: 0.36, pos: [-1.15, -0.62, 0], detail: 'Hydrogen atom at 104.5° bond angle with partial positive charge.' },
      { id: 'h2', symbol: 'H+', color: '#38BDF8', radius: 0.36, pos: [1.15, -0.62, 0], detail: 'Hydrogen atom forming polar covalent bond.' },
    ];
    return { atoms: a, bonds: [[0, 1], [0, 2]] };
  }, [formula]);

  const electronRing = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push([Math.cos(a) * 1.9, Math.sin(a) * 0.45, Math.sin(a) * 1.1]);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    if (!isPlaying || !moleculeRef.current) return;
    moleculeRef.current.rotation.y += delta * speed * 0.55;
    moleculeRef.current.rotation.x = Math.sin(performance.now() * 0.0004) * 0.15;
  });

  return (
    <group ref={moleculeRef}>
      <Line points={electronRing} color="#22D3EE" lineWidth={1.2} transparent opacity={0.45} />
      <Line
        points={electronRing.map(([x, y, z]) => [-x, z * 0.5, y])}
        color="#6366F1"
        lineWidth={1.2}
        transparent
        opacity={0.4}
      />

      {/* Covalent Bond Cylinders */}
      {bonds.map(([i, j], idx) => {
        const start = new THREE.Vector3(...atoms[i].pos);
        const end = new THREE.Vector3(...atoms[j].pos);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        const dir = end.clone().sub(start);
        const len = dir.length();
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir.normalize(),
        );
        return (
          <mesh key={idx} position={mid} quaternion={quat}>
            <cylinderGeometry args={[0.1, 0.1, len, 16]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.4} roughness={0.3} />
          </mesh>
        );
      })}

      {/* Atoms */}
      {atoms.map((atom) => (
        <group
          key={atom.id}
          position={atom.pos}
          onClick={(e) => {
            e.stopPropagation();
            onSelectObject({ id: atom.id, title: atom.symbol, detail: atom.detail });
          }}
        >
          <mesh>
            <sphereGeometry args={[atom.radius, 32, 32]} />
            <meshPhysicalMaterial
              color={atom.color}
              roughness={0.22}
              metalness={0.15}
              clearcoat={0.7}
              emissive={selectedId === atom.id ? '#22D3EE' : '#000000'}
              emissiveIntensity={selectedId === atom.id ? 0.35 : 0}
            />
          </mesh>
          {showLabels && (
            <Html distanceFactor={8} position={[0, atom.radius + 0.28, 0]} center>
              <div className="px-2 py-0.5 rounded bg-slate-900/85 text-slate-100 border border-slate-700 text-[10px] font-semibold whitespace-nowrap pointer-events-none">
                {atom.symbol}
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}
