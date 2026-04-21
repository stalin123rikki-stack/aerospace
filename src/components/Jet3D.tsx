
'use client';

import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';
import { X, Info, Shield, Zap, Target, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

// --- Part Specifications ---
const PART_DETAILS: Record<string, { title: string; desc: string; specs: string[]; icon: React.ReactNode }> = {
  RADOME: {
    title: "AN/APG-83 SABR",
    desc: "Active Electronically Scanned Array (AESA) radar providing 5th-gen capabilities.",
    specs: ["Range: 160nm+", "Multi-target tracking: 20+", "All-weather mapping"],
    icon: <Target className="w-5 h-5 text-primary" />
  },
  CANOPY: {
    title: "Polycarbonate Bubble",
    desc: "Single-piece frameless canopy providing unobstructed 360° visibility.",
    specs: ["Material: 3/4 inch polycarbonate", "Impact resistance: Bird strike rated", "HUD integrated projection"],
    icon: <Activity className="w-5 h-5 text-primary" />
  },
  AIRFOIL: {
    title: "Variable Geometry Wing",
    desc: "Semi-monocoque design optimized for high-g maneuvers and internal fuel storage.",
    specs: ["Max G-load: +9.0g", "Span: 32ft 8in", "Hardpoints: 9 total"],
    icon: <Shield className="w-5 h-5 text-primary" />
  },
  STABILIZER: {
    title: "Digital Fly-By-Wire",
    desc: "Quadruplex digital flight control system for relaxed static stability.",
    specs: ["Rate: 40 deg/sec", "Surface: All-moving tailplane", "Auto-trim active"],
    icon: <Zap className="w-5 h-5 text-primary" />
  },
  THRUST: {
    title: "F110-GE-129 Afterburner",
    desc: "High-performance turbofan providing superior thrust-to-weight ratio.",
    specs: ["Dry Thrust: 17,000 lbs", "Max Afterburner: 29,000 lbs", "Digital Engine Control"],
    icon: <Info className="w-5 h-5 text-primary" />
  }
};

// --- Procedural Jet Component ---
function F16Model({ onSelectPart }: { onSelectPart: (part: string) => void }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.02;
    }
  });

  return (
    <group ref={group}>
      {/* Fuselage - Main Body (Bright tactical grey) */}
      <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.4, 3, 32]} />
        <meshStandardMaterial color="#f1f5f9" metalness={0.8} roughness={0.1} />
      </mesh>

      {/* Nose Section - Integrated Radome */}
      <group position={[-1, 0, 0]}>
        <mesh position={[-0.9, 0, 0]} scale={[2.8, 1, 1]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[-0.3, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.16, 1.2, 32]} />
          <meshStandardMaterial color="#f1f5f9" metalness={0.8} />
        </mesh>
      </group>

      {/* Cockpit Canopy */}
      <mesh position={[-0.8, 0.28, 0]} scale={[1.4, 0.55, 0.65]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.6} metalness={1} roughness={0} />
      </mesh>

      {/* Wings */}
      <mesh position={[0.8, -0.05, 0]} scale={[1.8, 0.04, 4.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#f1f5f9" metalness={0.8} roughness={0.1} />
      </mesh>

      {/* Horizontal Stabilizers */}
      <mesh position={[2.2, -0.05, 0]} scale={[0.9, 0.02, 2.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#f1f5f9" metalness={0.8} />
      </mesh>

      {/* Vertical Stabilizer */}
      <mesh position={[2.1, 0.6, 0]} rotation={[0.3, 0, 0]} scale={[0.8, 1.3, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#f1f5f9" metalness={0.8} />
      </mesh>

      {/* Engine Exhaust Nozzle */}
      <mesh position={[2.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.38, 0.32, 0.6, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={1} roughness={0.5} />
      </mesh>

      {/* Small HUD Labels */}
      <Label position={[-1.8, 0.2, 0]} text="RADOME" onClick={() => onSelectPart('RADOME')} />
      <Label position={[-0.8, 0.6, 0]} text="CANOPY" onClick={() => onSelectPart('CANOPY')} />
      <Label position={[0.8, 0.1, 1.8]} text="AIRFOIL" onClick={() => onSelectPart('AIRFOIL')} />
      <Label position={[2.1, 1.3, 0]} text="STABILIZER" onClick={() => onSelectPart('STABILIZER')} />
      <Label position={[2.6, 0, 0]} text="THRUST" onClick={() => onSelectPart('THRUST')} />
    </group>
  );
}

function Label({ position, text, onClick }: { position: [number, number, number]; text: string; onClick: () => void }) {
  return (
    <Html position={position} center distanceFactor={10}>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className="flex flex-col items-center group cursor-pointer"
      >
        <div className="w-[1px] h-1.5 bg-primary/80 mb-0.5 group-hover:h-3 transition-all" />
        <div className="whitespace-nowrap bg-slate-950/95 border border-primary/40 text-white text-[5px] font-bold uppercase tracking-[0.15em] px-1 py-0.5 rounded-sm shadow-xl group-hover:bg-primary group-hover:text-black transition-colors">
          {text}
        </div>
      </button>
    </Html>
  );
}

export function Jet3D() {
  const [selectedPart, setSelectedPart] = useState<string | null>(null);

  const detail = selectedPart ? PART_DETAILS[selectedPart] : null;

  return (
    <div className="w-full h-full min-h-[500px] bg-slate-950 rounded-3xl overflow-hidden relative border border-slate-800 shadow-2xl group">
      {/* HUD Header */}
      <div className="absolute top-6 left-6 z-20 space-y-1 pointer-events-none">
        <h3 className="text-white font-black text-xl tracking-tighter uppercase italic bg-primary/10 px-2 py-0.5 rounded-sm border-l-2 border-primary inline-block">
          F-16 PRECISION RENDER
        </h3>
        <p className="text-slate-500 text-[8px] font-bold uppercase tracking-[0.2em] pl-1">
          Tactical Component Analysis
        </p>
      </div>

      {/* Details Interface Overlay */}
      {detail && (
        <div className="absolute top-6 right-6 z-30 w-64 bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-xl p-5 shadow-2xl animate-in fade-in slide-in-from-right-4">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              {detail.icon}
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6 text-slate-400 hover:text-white"
              onClick={() => setSelectedPart(null)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-black text-primary uppercase tracking-tighter mb-1">{selectedPart}</h4>
              <h3 className="text-lg font-bold text-white leading-tight">{detail.title}</h3>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">{detail.desc}</p>
            <div className="pt-4 border-t border-slate-800">
              <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Technical Specs</h5>
              <ul className="space-y-1.5">
                {detail.specs.map((spec, i) => (
                  <li key={i} className="text-[10px] text-slate-300 flex items-center gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[-6, 2, 6]} fov={30} />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minDistance={4} 
          maxDistance={15}
          autoRotate={!selectedPart}
          autoRotateSpeed={0.6}
        />
        
        <ambientLight intensity={1.5} />
        <directionalLight position={[15, 15, 15]} intensity={3} castShadow />
        <pointLight position={[-10, 5, 10]} intensity={2.5} color="#ffffff" />
        
        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
            <F16Model onSelectPart={setSelectedPart} />
          </Float>
          <Environment preset="night" />
        </Suspense>

        <gridHelper args={[20, 50, 0x1e293b, 0x0f172a]} position={[0, -2, 0]} />
      </Canvas>

      {/* Interaction Hint */}
      {!selectedPart && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none text-[8px] text-slate-500 font-bold uppercase tracking-[0.3em] animate-pulse">
          Select label to view system details
        </div>
      )}

      {/* Footer HUD Data */}
      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20 pointer-events-none">
        <div className="space-y-2">
          <div className="flex gap-2 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">Diagnostic Mode: ACTIVE</span>
          </div>
          <div className="font-mono text-[8px] text-slate-500 bg-slate-900/60 p-1.5 rounded border border-slate-800 backdrop-blur-sm">
            SERIAL_NUM: 84-1234_BLOCK_50
          </div>
        </div>
      </div>

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:25px_25px]" />
    </div>
  );
}
