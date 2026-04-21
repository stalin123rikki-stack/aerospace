
'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface Label {
  id: string;
  text: string;
  x: number; // Percentage from left
  y: number; // Percentage from top
}

const JET_LABELS: Label[] = [
  { id: 'cockpit', text: 'Cockpit', x: 75, y: 35 },
  { id: 'intake', text: 'Air Intake', x: 60, y: 65 },
  { id: 'wing', text: 'Wing', x: 35, y: 45 },
  { id: 'tail', text: 'Tail Fin', x: 10, y: 25 },
  { id: 'nozzle', text: 'Engine Exhaust', x: 5, y: 55 },
  { id: 'fuselage', text: 'Fuselage', x: 50, y: 40 },
  { id: 'gear', text: 'Landing Gear Bay', x: 55, y: 75 },
  { id: 'pylons', text: 'Hardpoints', x: 30, y: 60 },
];

export function Jet3D() {
  const [rotation, setRotation] = useState(0);
  const [targetRotation, setTargetRotation] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(null);

  // Smooth rotation logic using lerp
  useEffect(() => {
    const animate = () => {
      setRotation((prev) => {
        const diff = targetRotation - prev;
        if (Math.abs(diff) < 0.1) return targetRotation;
        return prev + diff * 0.1;
      });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [targetRotation]);

  // Mouse/Touch handlers
  const handleInteraction = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = x / rect.width;
    setTargetRotation(percentage * 360);
  };

  const onMouseMove = (e: React.MouseEvent) => handleInteraction(e.clientX);
  const onTouchMove = (e: React.TouchEvent) => handleInteraction(e.touches[0].clientX);

  // Fade out hint after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setHintVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Calculate squish and opacity
  const normalizedRotation = ((rotation % 360) + 360) % 360;
  const isBackView = normalizedRotation > 90 && normalizedRotation < 270;
  const squish = Math.abs(Math.cos((rotation * Math.PI) / 180));
  const scaleX = squish * 0.5 + 0.5; // Minimum 0.5 width to maintain visibility

  return (
    <div 
      ref={containerRef}
      className="w-full h-full min-h-[500px] bg-slate-950 rounded-3xl overflow-hidden relative border border-slate-800 shadow-2xl cursor-ew-resize group"
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
    >
      {/* HUD Overlays */}
      <div className="absolute top-8 left-8 z-20 space-y-1 pointer-events-none">
        <h3 className="text-white font-black text-2xl tracking-tighter uppercase italic bg-primary/20 px-3 py-1 rounded-sm border-l-4 border-primary inline-block">
          F-16 Tactical Visualizer
        </h3>
        <p className="text-slate-500 text-xs font-medium uppercase tracking-widest pl-1">
          Precision Sync • Interactive Analytics
        </p>
      </div>

      <div 
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-opacity duration-1000 z-10 pointer-events-none",
          hintVisible ? "opacity-100" : "opacity-0"
        )}
      >
        <p className="text-primary font-bold uppercase tracking-widest text-sm bg-black/50 px-4 py-2 rounded-full border border-primary/30">
          Move cursor to rotate
        </p>
      </div>

      {/* Jet Display Area */}
      <div className="absolute inset-0 flex items-center justify-center p-12 overflow-hidden perspective-[1000px]">
        <div 
          className="relative w-full aspect-video transition-transform duration-75"
          style={{ 
            transform: `rotateY(${rotation}deg) scaleX(${scaleX})`,
            transformStyle: 'preserve-3d'
          }}
        >
          <Image
            src="https://media.defense.gov/2003/Feb/10/2000030393/-1/-1/0/010205-F-1631A-001.JPG"
            alt="F-16 Fighting Falcon"
            fill
            unoptimized
            className="object-contain pointer-events-none"
            priority
          />

          {/* Labels - positioned relative to the jet surface */}
          {JET_LABELS.map((label) => (
            <div
              key={label.id}
              className={cn(
                "absolute transition-all duration-300",
                isBackView ? "opacity-0 scale-90" : "opacity-100 scale-100"
              )}
              style={{
                left: `${label.x}%`,
                top: `${label.y}%`,
                transform: `rotateY(${-rotation}deg) scaleX(${1/scaleX}) translate(-50%, -50%)`, // Counter-rotate labels to keep them readable
              }}
            >
              {/* Leader Line */}
              <div className="w-px h-8 bg-primary/40 absolute bottom-full left-1/2 -translate-x-1/2 mb-1" />
              
              {/* Badge */}
              <div className="whitespace-nowrap bg-slate-900/90 border border-primary/50 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded shadow-[0_0_15px_rgba(var(--primary),0.3)]">
                {label.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom HUD */}
      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20 pointer-events-none">
        <div className="space-y-2">
          <div className="flex gap-2 items-center">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Tracking Active</span>
          </div>
          <div className="text-slate-400 font-mono text-[10px]">
            ROT_X: {normalizedRotation.toFixed(1)}°
          </div>
        </div>
        
        <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-75" 
            style={{ width: `${(normalizedRotation / 360) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
