
'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function JetMesh() {
  const group = useRef<THREE.Group>(null);

  // We use useFrame to create a continuous 360 degree rotation
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Fuselage */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.4, 4, 32]} />
          <meshStandardMaterial color="#2d3748" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Nose Cone */}
        <mesh position={[2.5, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.3, 1, 32]} />
          <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Main Wings */}
        <mesh position={[-0.5, 0, 0]}>
          <boxGeometry args={[1.5, 0.05, 4]} />
          <meshStandardMaterial color="#4a5568" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Tail Horizontal Stabilizers */}
        <mesh position={[-1.8, 0, 0]}>
          <boxGeometry args={[0.8, 0.05, 1.5]} />
          <meshStandardMaterial color="#4a5568" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Vertical Stabilizer (Tail Fin) */}
        <mesh position={[-1.8, 0.4, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.6, 0.8, 0.05]} />
          <meshStandardMaterial color="#2d3748" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Cockpit */}
        <mesh position={[1.2, 0.25, 0]}>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color="#63b3ed" transparent opacity={0.6} metalness={1} roughness={0} />
        </mesh>

        {/* Engines / Exhaust */}
        <mesh position={[-2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
          <meshStandardMaterial color="#1a202c" metalness={1} roughness={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

export function Jet3D() {
  return (
    <div className="w-full h-full min-h-[400px] bg-slate-900 rounded-3xl overflow-hidden relative border border-slate-800 shadow-2xl">
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-white font-black text-xl tracking-tight uppercase italic">F-16 Interactive</h3>
        <p className="text-slate-400 text-xs">360° Automatic Rotation • Drag to Explore</p>
      </div>
      
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[5, 2, 5]} fov={40} />
        <OrbitControls 
          enablePan={false} 
          minDistance={3} 
          maxDistance={10}
          autoRotate={false} // We handle rotation in useFrame for more control
        />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} />
        
        <React.Suspense fallback={null}>
          <JetMesh />
          <Environment preset="city" />
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4.5} />
        </React.Suspense>
      </Canvas>
    </div>
  );
}
