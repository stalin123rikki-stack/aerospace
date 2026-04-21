
'use client';

import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';
import { X, Info, Shield, Zap, Target, Activity, Crosshair } from 'lucide-react';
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
      {/* Fuselage - Main Body */}
      <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.4, 3, 32]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Nose Section */}
      <group position={[-1, 0, 0]}>
        <mesh position={[-0.9, 0, 0]} scale={[2.8, 1, 1]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[-0.3, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.16, 1.2, 32]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
        </mesh>
      </group>

      {/* Cockpit Canopy */}
      <mesh position={[-0.8, 0.28, 0]} scale={[1.4, 0.55, 0.65]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#0ea5e9" transparent opacity={0.5} metalness={1} roughness={0} />
      </mesh>

      {/* Wings */}
      <mesh position={[0.8, -0.05, 0]} scale={[1.8, 0.04, 4.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Horizontal Stabilizers */}
      <mesh position={[2.2, -0.05, 0]} scale={[0.9, 0.02, 2.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
      </mesh>

      {/* Vertical Stabilizer */}
      <mesh position={[2.1, 0.6, 0]} rotation={[0.3, 0, 0]} scale={[0.8, 1.3, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
      </mesh>

      {/* Engine Exhaust Nozzle */}
      <mesh position={[2.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.38, 0.32, 0.6, 32]} />
        <meshStandardMaterial color="#0f172a" metalness={1} roughness={0.5} />
      </mesh>

      {/* Small HUD Labels */}
      <HUDLabel position={[-1.8, 0.1, 0]} text="RAD" onClick={() => onSelectPart('RADOME')} />
      <HUDLabel position={[-0.8, 0.6, 0]} text="CPT" onClick={() => onSelectPart('CANOPY')} />
      <HUDLabel position={[0.8, 0.1, 1.8]} text="WNG" onClick={() => onSelectPart('AIRFOIL')} />
      <HUDLabel position={[2.1, 1.3, 0]} text="STB" onClick={() => onSelectPart('STABILIZER')} />
      <HUDLabel position={[2.6, 0, 0]} text="ENG" onClick={() => onSelectPart('THRUST')} />
    </group>
  );
}

function HUDLabel({ position, text, onClick }: { position: [number, number, number]; text: string; onClick: () => void }) {
  return (
    <Html position={position} center distanceFactor={10}>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className="relative group cursor-pointer p-2 flex flex-col items-center gap-1"
      >
        {/* Connection Line */}
        <div className="absolute -top-4 left-1/2 w-[1px] h-4 bg-primary/40 group-hover:bg-primary transition-colors" />
        
        {/* HUD Box */}
        <div className="relative bg-slate-950/80 border border-primary/20 backdrop-blur-sm px-2 py-0.5 group-hover:border-primary group-hover:bg-primary/20 transition-all">
          {/* Brackets */}
          <div className="absolute -top-1 -left-1 w-1.5 h-1.5 border-t border-l border-primary opacity-60 group-hover:opacity-100" />
          <div className="absolute -top-1 -right-1 w-1.5 h-1.5 border-t border-r border-primary opacity-60 group-hover:opacity-100" />
          <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 border-b border-l border-primary opacity-60 group-hover:opacity-100" />
          <div className="absolute -bottom-1 -right-1 w-1.5 h-1.5 border-b border-r border-primary opacity-60 group-hover:opacity-100" />
          
          <span className="text-[7px] font-mono text-primary font-bold tracking-[0.2em] flex items-center gap-1">
            <Crosshair className="w-2 h-2 animate-pulse" />
            {text}
          </span>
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
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
          <h3 className="text-white font-black text-xl tracking-tighter uppercase italic">
            AERO<span className="text-primary">STRIKE</span> HUD
          </h3>
        </div>
        <p className="text-slate-500 text-[8px] font-bold uppercase tracking-[0.3em] pl-1">
          System Diagnostics / Active
        </p>
      </div>

      {/* Details Interface Overlay */}
      {detail && (
        <div className="absolute top-6 right-6 z-30 w-72 bg-slate-900/90 backdrop-blur-xl border border-primary/20 rounded-lg p-6 shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in-95 duration-200">
          <div className="flex justify-between items-start mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary">
                {detail.icon}
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest">{selectedPart}</span>
              </div>
              <h3 className="text-xl font-black text-white leading-tight uppercase italic">{detail.title}</h3>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-800"
              onClick={() => setSelectedPart(null)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="space-y-6">
            <div className="p-3 bg-primary/5 rounded border border-primary/10">
              <p className="text-slate-300 text-xs leading-relaxed font-medium">{detail.desc}</p>
            </div>
            
            <div className="space-y-3">
              <h5 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] flex items-center gap-2">
                <Activity className="w-3 h-3" />
                Live Telemetry
              </h5>
              <ul className="space-y-2">
                {detail.specs.map((spec, i) => (
                  <li key={i} className="text-[10px] text-slate-400 font-mono flex items-center justify-between border-b border-slate-800 pb-1.5">
                    <span className="text-slate-500">{spec.split(':')[0]}</span>
                    <span className="text-slate-200">{spec.split(':')[1]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[-5, 2, 5]} fov={30} />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minDistance={4} 
          maxDistance={12}
          autoRotate={!selectedPart}
          autoRotateSpeed={0.8}
        />
        
        {/* Tactical Lighting */}
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" castShadow />
        <pointLight position={[-5, 5, -5]} intensity={1.5} color="#0ea5e9" />
        <directionalLight position={[0, 10, 0]} intensity={1} color="#ffffff" />
        
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
            <F16Model onSelectPart={setSelectedPart} />
          </Float>
          <Environment preset="city" />
        </Suspense>

        {/* HUD Grid */}
        <gridHelper args={[20, 40, 0x334155, 0x1e293b]} position={[0, -2, 0]} />
      </Canvas>

      {/* Interaction Hint */}
      {!selectedPart && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center gap-3">
          <div className="text-[8px] text-primary font-bold uppercase tracking-[0.4em] animate-pulse">
            Engage HUD labels to inspect modules
          </div>
          <div className="flex gap-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary/40" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary/40" />
          </div>
        </div>
      )}

      {/* Footer HUD Data */}
      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20 pointer-events-none">
        <div className="space-y-2">
          <div className="flex gap-2 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase">System: Nominal</span>
          </div>
          <div className="font-mono text-[9px] text-slate-600 tracking-tighter">
            COORD_X: 34.0522 N | COORD_Y: 118.2437 W
          </div>
        </div>
        <div className="text-right space-y-1">
          <div className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Frame Analysis</div>
          <div className="text-[12px] text-white font-mono font-black italic tracking-tighter">F16-V_BLOCK_70</div>
        </div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
    </div>
  );
}

