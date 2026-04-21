
'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function JetMesh() {
  const group = useRef<THREE.Group>(null);

  // Continuous 360 degree rotation
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.6}>
        {/* Fuselage - Main Body */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.25, 0.35, 4.5, 32]} />
          <meshStandardMaterial color="#4a5568" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Nose Cone - Radar/Front */}
        <mesh position={[2.7, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.25, 1.2, 32]} />
          <meshStandardMaterial color="#2d3748" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Cockpit Canopy */}
        <mesh position={[1.4, 0.28, 0]} scale={[1.2, 0.8, 1]}>
          <sphereGeometry args={[0.22, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial 
            color="#a0aec0" 
            transparent 
            opacity={0.4} 
            metalness={1} 
            roughness={0}
            envMapIntensity={2}
          />
        </mesh>

        {/* Main Wings - Delta Shape Approximation */}
        <mesh position={[-0.4, -0.05, 0]}>
          <boxGeometry args={[1.8, 0.04, 3.8]} />
          <meshStandardMaterial color="#718096" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* Horizontal Tail Stabilizers */}
        <mesh position={[-1.9, -0.05, 0]}>
          <boxGeometry args={[0.9, 0.03, 1.8]} />
          <meshStandardMaterial color="#718096" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Vertical Stabilizer (Tail Fin) */}
        <mesh position={[-1.9, 0.45, 0]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.7, 1, 0.05]} />
          <meshStandardMaterial color="#4a5568" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Engine Nozzle / Exhaust */}
        <mesh position={[-2.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.32, 0.5, 32]} />
          <meshStandardMaterial color="#1a202c" metalness={1} roughness={0.4} />
        </mesh>

        {/* Engine Intake (Underbelly) */}
        <mesh position={[0.8, -0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.2, 1.5, 0.4]} />
          <meshStandardMaterial color="#2d3748" metalness={0.8} roughness={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

export function Jet3D() {
  return (
    <div className="w-full h-full min-h-[450px] bg-slate-950 rounded-3xl overflow-hidden relative border border-slate-800 shadow-2xl">
      <div className="absolute top-8 left-8 z-10 space-y-1">
        <h3 className="text-white font-black text-2xl tracking-tighter uppercase italic bg-primary/20 px-3 py-1 rounded-sm border-l-4 border-primary inline-block">
          F-16 Tactical Visualizer
        </h3>
        <p className="text-slate-500 text-xs font-medium uppercase tracking-widest pl-1">
          Synchronized 360° Rotation • Active Profile
        </p>
      </div>
      
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[6, 3, 6]} fov={35} />
        <OrbitControls 
          enablePan={false} 
          minDistance={4} 
          maxDistance={12}
          autoRotate={false}
        />
        
        <ambientLight intensity={0.4} />
        <spotLight position={[15, 15, 10]} angle={0.2} penumbra={1} intensity={2.5} castShadow />
        <pointLight position={[-10, -5, -10]} intensity={1.5} color="#4299e1" />
        
        <React.Suspense fallback={null}>
          <JetMesh />
          <Environment preset="night" />
          <ContactShadows 
            position={[0, -1.8, 0]} 
            opacity={0.6} 
            scale={12} 
            blur={2.5} 
            far={5} 
            color="#000000"
          />
        </React.Suspense>
      </Canvas>
      
      <div className="absolute bottom-6 right-6 flex gap-2">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">System Online</span>
      </div>
    </div>
  );
}
