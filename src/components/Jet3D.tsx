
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
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <group ref={group}>
      {/* Fuselage - Main Body */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.4, 4, 16]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Nose Cone */}
      <mesh position={[-2.5, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.3, 1, 16]} />
        <meshStandardMaterial color="#475569" metalness={0.7} />
      </mesh>

      {/* Cockpit Canopy */}
      <mesh position={[-1.2, 0.25, 0]} scale={[1.2, 0.5, 0.6]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.6} metalness={1} roughness={0} />
      </mesh>

      {/* Wings - Delta Shape */}
      <mesh position={[0.5, -0.1, 0]} scale={[1.5, 0.05, 4.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Horizontal Stabilizers (Tail Wings) */}
      <mesh position={ [1.6, -0.1, 0] } scale={[0.8, 0.03, 2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} />
      </mesh>

      {/* Vertical Stabilizer (Tail Fin) */}
      <mesh position={[1.6, 0.5, 0]} rotation={[0.4, 0, 0]} scale={[0.8, 1.2, 0.05]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} />
      </mesh>

      {/* Engine Exhaust */}
      <mesh position={2, 0, 0} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.3, 0.5, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={1} roughness={0.5} />
      </mesh>

      {/* Air Intake (Underneath) */}
      <mesh position={[-0.8, -0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.2, 0.6, 0.5]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* 3D Labels - repositioned and smaller */}
      <Label position={[-1.2, 0.6, 0]} text="Cockpit" />
      <Label position={[-0.8, -0.5, 0]} text="Air Intake" />
      <Label position={[0.5, 0.1, 1.8]} text="Main Wing" />
      <Label position={[1.6, 1.2, 0]} text="Tail Fin" />
      <Label position={[2.2, 0, 0]} text="Engine" />
      <Label position={[0, -0.4, 0.6]} text="Hardpoint" />
    </group>
  );
}

function Label({ position, text }: { position: [number, number, number]; text: string }) {
  return (
    <Html position={position} center distanceFactor={10}>
      <div className="flex flex-col items-center pointer-events-none">
        <div className="w-[1px] h-4 bg-primary/60 mb-0.5" />
        <div className="whitespace-nowrap bg-slate-900/95 border border-primary/40 text-white text-[8px] font-bold uppercase tracking-tight px-2 py-0.5 rounded shadow-[0_0_10px_rgba(var(--primary),0.1)]">
          <span className="text-primary mr-1 font-mono">▸</span>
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
          F-16 Tactical Visualizer
        </h3>
        <p className="text-slate-500 text-[8px] font-bold uppercase tracking-[0.2em] pl-1">
          System 3D // Rendering Active
        </p>
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[-5, 2, 5]} fov={35} />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minDistance={3} 
          maxDistance={12}
          autoRotate
          autoRotateSpeed={0.5}
        />
        
        <ambientLight intensity={1.2} />
        <pointLight position={[10, 10, 10]} intensity={2} />
        <pointLight position={[-10, 5, -10]} intensity={1} color="#38bdf8" />
        <spotLight position={[0, 10, 0]} angle={0.5} penumbra={1} intensity={2} />
        
        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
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
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Mesh Sync High-Res</span>
          </div>
          <div className="font-mono text-[8px] text-slate-500 bg-slate-900/40 p-1.5 rounded border border-slate-800 backdrop-blur-sm">
            GEOM_ID: F-16_V3_ENHANCED
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <div className="text-[8px] text-primary/60 font-bold uppercase">Drag to Rotate // Scroll to Zoom</div>
        </div>
      </div>

      {/* Scanning Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px:30px]" />
    </div>
  );
}
