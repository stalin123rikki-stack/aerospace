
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
      {/* Fuselage */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.4, 4, 16]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Nose Cone */}
      <mesh position={[-2.5, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.3, 1, 16]} />
        <meshStandardMaterial color="#2d3748" metalness={0.6} />
      </mesh>

      {/* Cockpit Canopy */}
      <mesh position={[-1.2, 0.25, 0]} scale={[1.2, 0.5, 0.6]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#1a365d" transparent opacity={0.7} metalness={1} roughness={0} />
      </mesh>

      {/* Wings */}
      <mesh position={[0.5, -0.1, 0]} scale={[1.5, 0.05, 4.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Horizontal Stabilizers (Tail Wings) */}
      <mesh position={[1.6, -0.1, 0]} scale={[0.8, 0.03, 2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} />
      </mesh>

      {/* Vertical Stabilizer (Tail Fin) */}
      <mesh position={[1.6, 0.5, 0]} rotation={[0.4, 0, 0]} scale={[0.8, 1.2, 0.05]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#4a5568" metalness={0.8} />
      </mesh>

      {/* Engine Exhaust */}
      <mesh position={[2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.3, 0.5, 16]} />
        <meshStandardMaterial color="#1a202c" metalness={1} roughness={0.5} />
      </mesh>

      {/* Air Intake (Underneath) */}
      <mesh position={[-0.8, -0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.2, 0.6, 0.5]} />
        <meshStandardMaterial color="#1a202c" />
      </mesh>

      {/* 3D Labels */}
      <Label position={[-1.2, 0.8, 0]} text="Cockpit" />
      <Label position={[-0.8, -0.6, 0]} text="Air Intake" />
      <Label position={[0.5, 0.1, 2]} text="Main Wing" />
      <Label position={[1.6, 1.5, 0]} text="Tail Fin" />
      <Label position={[2.5, 0, 0]} text="Engine Exhaust" />
      <Label position={[0, -0.5, 0]} text="Fuselage" />
      <Label position={[0, -0.4, 0.8]} text="Hardpoints" />
      <Label position={[-0.2, -0.5, 0]} text="Landing Gear Bay" />
    </group>
  );
}

function Label({ position, text }: { position: [number, number, number]; text: string }) {
  return (
    <Html position={position} center distanceFactor={10}>
      <div className="flex flex-col items-center">
        <div className="w-px h-8 bg-primary/40 mb-1" />
        <div className="whitespace-nowrap bg-slate-900/90 border border-primary/50 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded shadow-[0_0_20px_rgba(var(--primary),0.2)]">
          <span className="text-primary mr-2 font-mono">▸</span>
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
      <div className="absolute top-8 left-8 z-20 space-y-1 pointer-events-none">
        <h3 className="text-white font-black text-2xl tracking-tighter uppercase italic bg-primary/20 px-3 py-1 rounded-sm border-l-4 border-primary inline-block">
          Tactical Visualizer
        </h3>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] pl-1">
          F-16 System 3D // Active
        </p>
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[-5, 2, 5]} fov={40} />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minDistance={4} 
          maxDistance={10}
          autoRotate
          autoRotateSpeed={1}
        />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <F16Model />
          </Float>
          <Environment preset="night" />
        </Suspense>

        {/* Tactical Grid Floor */}
        <gridHelper args={[20, 20, 0x334155, 0x1e293b]} position={[0, -2, 0]} />
      </Canvas>

      {/* Footer HUD Data */}
      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-20 pointer-events-none">
        <div className="space-y-3">
          <div className="flex gap-3 items-center">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">3D Mesh Synchronized</span>
          </div>
          <div className="font-mono text-[10px] text-slate-500 bg-slate-900/50 p-2 rounded border border-slate-800 backdrop-blur-sm">
            GEOM_ID: F-16_BLOCK_50<br/>
            COORD_SYS: WGS84_3D
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Navigation Control</div>
          <div className="text-[10px] text-primary/70 font-bold uppercase">Click and Drag to Explore</div>
        </div>
      </div>

      {/* Scanning Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
}
