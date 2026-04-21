
'use client';

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

// --- Procedural Jet Component ---
function F16Model() {
  const group = useRef<THREE.Group>(null);

  // Subtle breathing animation
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.02;
    }
  });

  return (
    <group ref={group}>
      {/* Fuselage - Main Body (Slightly tapered for area ruling) */}
      <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.4, 3, 32]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Nose Section - Refined for realistic radome look */}
      <group position={[-1, 0, 0]}>
        {/* Radar Dome (The "Normal" Nose) - Lighter color like real F-16s */}
        <mesh position={[-1.2, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.15, 1.2, 32]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.4} roughness={0.6} />
        </mesh>
        {/* Transition from nose to fuselage */}
        <mesh position={[-0.3, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.15, 0.8, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} />
        </mesh>
      </group>

      {/* Cockpit Canopy - Refined positioning */}
      <mesh position={[-0.8, 0.28, 0]} scale={[1.4, 0.55, 0.65]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#0ea5e9" transparent opacity={0.6} metalness={1} roughness={0} />
      </mesh>

      {/* Wings - Realistic Delta-Clipped Shape */}
      <mesh position={[0.8, -0.05, 0]} scale={[1.8, 0.04, 4.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Horizontal Stabilizers */}
      <mesh position={[2.2, -0.05, 0]} scale={[0.9, 0.02, 2.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} />
      </mesh>

      {/* Vertical Stabilizer - Slanted like real F-16 */}
      <mesh position={[2.1, 0.6, 0]} rotation={[0.3, 0, 0]} scale={[0.8, 1.3, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} />
      </mesh>

      {/* Engine Exhaust Nozzle */}
      <mesh position={[2.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.38, 0.32, 0.6, 32]} />
        <meshStandardMaterial color="#334155" metalness={1} roughness={0.4} />
      </mesh>

      {/* Air Intake - Signature F-16 smile shape underneath */}
      <mesh position={[-0.2, -0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.15, 0.8, 0.45]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* HUD Labels - Small and Tactical */}
      <Label position={[-1.8, 0.2, 0]} text="RADAR" />
      <Label position={[-0.8, 0.6, 0]} text="HUD" />
      <Label position={[-0.2, -0.6, 0]} text="INTAKE" />
      <Label position={[0.8, 0.1, 1.8]} text="WING" />
      <Label position={[2.1, 1.3, 0]} text="TAIL" />
      <Label position={[2.6, 0, 0]} text="ENGINE" />
    </group>
  );
}

function Label({ position, text }: { position: [number, number, number]; text: string }) {
  return (
    <Html position={position} center distanceFactor={10}>
      <div className="flex flex-col items-center pointer-events-none">
        <div className="w-[1px] h-2 bg-primary/60 mb-0.5" />
        <div className="whitespace-nowrap bg-slate-900/90 border border-primary/30 text-white text-[6px] font-bold uppercase tracking-widest px-1 py-0.5 rounded shadow-lg backdrop-blur-md">
          {text}
        </div>
      </div>
    </Html>
  );
}

export function Jet3D() {
  return (
    <div className="w-full h-full min-h-[500px] bg-slate-950 rounded-3xl overflow-hidden relative border border-slate-800 shadow-2xl group">
      {/* HUD Header */}
      <div className="absolute top-6 left-6 z-20 space-y-1 pointer-events-none">
        <h3 className="text-white font-black text-xl tracking-tighter uppercase italic bg-primary/10 px-2 py-0.5 rounded-sm border-l-2 border-primary inline-block">
          F-16 VISUALIZER
        </h3>
        <p className="text-slate-500 text-[8px] font-bold uppercase tracking-[0.2em] pl-1">
          Tactical Reconnaissance Unit
        </p>
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[-6, 2, 6]} fov={30} />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minDistance={4} 
          maxDistance={15}
          autoRotate
          autoRotateSpeed={0.8}
        />
        
        {/* Bright tactical lighting for clear visibility */}
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={2.5} castShadow />
        <pointLight position={[-10, -5, -10]} intensity={1.5} color="#38bdf8" />
        <spotLight position={[0, 10, 0]} angle={0.4} penumbra={1} intensity={2} />
        
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
            <F16Model />
          </Float>
          <Environment preset="city" />
        </Suspense>

        {/* Tactical Grid Floor */}
        <gridHelper args={[20, 40, 0x1e293b, 0x0f172a]} position={[0, -2, 0]} />
      </Canvas>

      {/* Footer HUD Data */}
      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20 pointer-events-none">
        <div className="space-y-2">
          <div className="flex gap-2 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Active Tracking</span>
          </div>
          <div className="font-mono text-[8px] text-slate-500 bg-slate-900/40 p-1.5 rounded border border-slate-800 backdrop-blur-sm">
            GEOM_REF: F-16_BLOCK_50
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <div className="text-[8px] text-primary/60 font-bold uppercase">Manual Control Enabled</div>
        </div>
      </div>

      {/* Scanning Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px]" />
    </div>
  );
}
