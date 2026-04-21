
'use client';

import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';
import { X, Info, Shield, Zap, Target, Activity, Crosshair, Circle } from 'lucide-react';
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
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.015;
    }
  });

  return (
    <group ref={group}>
      {/* Fuselage - Main Body */}
      <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.4, 3, 32]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Nose Section */}
      <group position={[-1, 0, 0]}>
        <mesh position={[-0.9, 0, 0]} scale={[2.8, 1, 1]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.4} roughness={0.6} />
        </mesh>
        <mesh position={[-0.3, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.16, 1.2, 32]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.8} />
        </mesh>
      </group>

      {/* Cockpit Canopy */}
      <mesh position={[-0.8, 0.28, 0]} scale={[1.4, 0.55, 0.65]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#7dd3fc" transparent opacity={0.4} metalness={1} roughness={0} />
      </mesh>

      {/* Wings */}
      <mesh position={[0.8, -0.05, 0]} scale={[1.8, 0.04, 4.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Horizontal Stabilizers */}
      <mesh position={[2.2, -0.05, 0]} scale={[0.9, 0.02, 2.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.8} />
      </mesh>

      {/* Vertical Stabilizer */}
      <mesh position={[2.1, 0.6, 0]} rotation={[0.3, 0, 0]} scale={[0.8, 1.3, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.8} />
      </mesh>

      {/* Engine Exhaust Nozzle */}
      <mesh position={[2.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.38, 0.32, 0.6, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={1} roughness={0.4} />
      </mesh>

      {/* Modern Circular Labels */}
      <HUDLabel position={[-1.8, 0.1, 0]} text="Radome" onClick={() => onSelectPart('RADOME')} />
      <HUDLabel position={[-0.8, 0.6, 0]} text="Canopy" onClick={() => onSelectPart('CANOPY')} />
      <HUDLabel position={[0.8, 0.1, 1.8]} text="Airfoil" onClick={() => onSelectPart('AIRFOIL')} />
      <HUDLabel position={[2.1, 1.3, 0]} text="Stabilizer" onClick={() => onSelectPart('STABILIZER')} />
      <HUDLabel position={[2.6, 0, 0]} text="Thrust" onClick={() => onSelectPart('THRUST')} />
    </group>
  );
}

function HUDLabel({ position, text, onClick }: { position: [number, number, number]; text: string; onClick: () => void }) {
  return (
    <Html position={position} center distanceFactor={10}>
      <div className="flex flex-col items-center group pointer-events-none">
        {/* Anchor Point */}
        <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary),0.8)] ring-4 ring-primary/20 transition-all group-hover:scale-125" />
        
        {/* Vertical Line */}
        <div className="w-[1px] h-6 bg-gradient-to-b from-primary to-transparent" />
        
        {/* Glass Label */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-full shadow-lg transition-all hover:bg-primary hover:border-primary group/btn active:scale-95"
        >
          <Circle className="w-2 h-2 fill-primary group-hover/btn:fill-white transition-colors" />
          <span className="text-[9px] font-bold text-slate-200 uppercase tracking-widest group-hover/btn:text-white">
            {text}
          </span>
        </button>
      </div>
    </Html>
  );
}

export function Jet3D() {
  const [selectedPart, setSelectedPart] = useState<string | null>(null);

  const detail = selectedPart ? PART_DETAILS[selectedPart] : null;

  return (
    <div className="w-full h-full min-h-[500px] bg-slate-950 rounded-3xl overflow-hidden relative border border-slate-800 shadow-2xl group">
      {/* Minimal Header */}
      <div className="absolute top-8 left-8 z-20 pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg tracking-tight uppercase">
              System <span className="text-slate-500 font-light">Analytics</span>
            </h3>
            <p className="text-slate-500 text-[9px] font-medium uppercase tracking-[0.3em]">
              Real-time Asset Monitoring
            </p>
          </div>
        </div>
      </div>

      {/* Modern Data Overlay */}
      {detail && (
        <div className="absolute top-8 right-8 z-30 w-80 bg-slate-900/40 backdrop-blur-2xl border border-white/5 rounded-2xl p-6 shadow-2xl animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="flex justify-between items-start mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary/80">
                {detail.icon}
                <span className="text-[10px] font-semibold uppercase tracking-widest">{selectedPart}</span>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">{detail.title}</h3>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 rounded-full text-slate-400 hover:text-white hover:bg-white/10"
              onClick={() => setSelectedPart(null)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-6">
            <p className="text-slate-400 text-xs leading-relaxed">{detail.desc}</p>
            
            <div className="space-y-3">
              <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                <Target className="w-3 h-3" />
                Performance Data
              </h5>
              <div className="grid gap-2">
                {detail.specs.map((spec, i) => (
                  <div key={i} className="bg-white/5 rounded-lg p-3 flex justify-between items-center border border-white/5 hover:border-primary/20 transition-colors">
                    <span className="text-[10px] text-slate-500 uppercase font-medium">{spec.split(':')[0]}</span>
                    <span className="text-[10px] text-slate-100 font-bold">{spec.split(':')[1]}</span>
                  </div>
                ))}
              </div>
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
          autoRotateSpeed={0.5}
        />
        
        {/* Crisp Studio Lighting */}
        <ambientLight intensity={0.4} />
        <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={2} color="#ffffff" castShadow />
        <pointLight position={[-5, 5, -5]} intensity={1} color="#0ea5e9" />
        <directionalLight position={[0, 5, 10]} intensity={1.5} color="#ffffff" />
        
        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
            <F16Model onSelectPart={setSelectedPart} />
          </Float>
          <Environment preset="night" />
        </Suspense>

        {/* Clean Radial Grid */}
        <gridHelper args={[30, 60, 0x1e293b, 0x0f172a]} position={[0, -2, 0]} />
      </Canvas>

      {/* Status Footer */}
      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center z-20 pointer-events-none">
        <div className="flex gap-6">
          <div className="space-y-1">
            <span className="text-[8px] text-slate-600 font-bold uppercase tracking-widest">Latency</span>
            <div className="text-[10px] text-primary font-mono font-bold">4.2ms</div>
          </div>
          <div className="space-y-1">
            <span className="text-[8px] text-slate-600 font-bold uppercase tracking-widest">Telemetry</span>
            <div className="text-[10px] text-slate-400 font-mono font-bold italic">Synchronized</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-12 bg-slate-800" />
          <span className="text-[10px] text-white font-bold tracking-tighter uppercase italic">
            F16-V Block 70
          </span>
        </div>
      </div>

      {/* Subtle Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] [background-size:100%_4px,3px_100%] opacity-20" />
    </div>
  );
}
