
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
      {/* Fuselage - Main Body (High-visibility tactical grey) */}
      <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.4, 3, 32]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.1} />
      </mesh>

      {/* Nose Section - Integrated Radome (Smoother transition, no sharp cone) */}
      <group position={[-1, 0, 0]}>
        {/* Rounded Radome Tip */}
        <mesh position={[-0.9, 0, 0]} scale={[2.8, 1, 1]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.2} roughness={0.8} />
        </mesh>
        {/* Smooth transition to body */}
        <mesh position={[-0.3, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.16, 1.2, 32]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} />
        </mesh>
      </group>

      {/* Cockpit Canopy - Brighter emission for visibility */}
      <mesh position={[-0.8, 0.28, 0]} scale={[1.4, 0.55, 0.65]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#0284c7" transparent opacity={0.7} metalness={1} roughness={0} />
      </mesh>

      {/* Wings - Realistic Shape */}
      <mesh position={[0.8, -0.05, 0]} scale={[1.8, 0.04, 4.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.1} />
      </mesh>

      {/* Horizontal Stabilizers */}
      <mesh position={[2.2, -0.05, 0]} scale={[0.9, 0.02, 2.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
      </mesh>

      {/* Vertical Stabilizer */}
      <mesh position={[2.1, 0.6, 0]} rotation={[0.3, 0, 0]} scale={[0.8, 1.3, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
      </mesh>

      {/* Engine Exhaust Nozzle */}
      <mesh position={[2.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.38, 0.32, 0.6, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={1} roughness={0.5} />
      </mesh>

      {/* Air Intake */}
      <mesh position={[-0.2, -0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.15, 0.8, 0.45]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Small HUD Labels */}
      <Label position={[-1.8, 0.2, 0]} text="RADOME" />
      <Label position={[-0.8, 0.6, 0]} text="CANOPY" />
      <Label position={[0.8, 0.1, 1.8]} text="AIRFOIL" />
      <Label position={[2.1, 1.3, 0]} text="STABILIZER" />
      <Label position={[2.6, 0, 0]} text="THRUST" />
    </group>
  );
}

function Label({ position, text }: { position: [number, number, number]; text: string }) {
  return (
    <Html position={position} center distanceFactor={10}>
      <div className="flex flex-col items-center pointer-events-none">
        <div className="w-[1px] h-1.5 bg-primary/80 mb-0.5" />
        <div className="whitespace-nowrap bg-slate-950/95 border border-primary/40 text-white text-[5px] font-bold uppercase tracking-[0.15em] px-1 py-0.5 rounded-sm shadow-xl">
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
          F-16 PRECISION RENDER
        </h3>
        <p className="text-slate-500 text-[8px] font-bold uppercase tracking-[0.2em] pl-1">
          High-Fidelity Tactical Unit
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
          autoRotateSpeed={0.6}
        />
        
        {/* Intense lighting for clear visibility */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[15, 15, 15]} intensity={3} castShadow />
        <pointLight position={[-10, 5, 10]} intensity={2.5} color="#ffffff" />
        <spotLight position={[0, 15, 0]} angle={0.5} penumbra={1} intensity={3} />
        
        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
            <F16Model />
          </Float>
          <Environment preset="night" />
        </Suspense>

        {/* Tactical Grid Floor */}
        <gridHelper args={[20, 50, 0x1e293b, 0x0f172a]} position={[0, -2, 0]} />
      </Canvas>

      {/* Footer HUD Data */}
      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20 pointer-events-none">
        <div className="space-y-2">
          <div className="flex gap-2 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Visual Authentication Active</span>
          </div>
          <div className="font-mono text-[8px] text-slate-500 bg-slate-900/60 p-1.5 rounded border border-slate-800 backdrop-blur-sm">
            MODEL_ID: F-16_FALCON_V2
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <div className="text-[8px] text-primary/80 font-bold uppercase">Manual Intercept Enabled</div>
        </div>
      </div>

      {/* Scanning Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:25px_25px]" />
    </div>
  );
}
