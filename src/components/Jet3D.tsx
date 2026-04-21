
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
  { id: 'cockpit', text: 'Cockpit', x: 38, y: 55 },
  { id: 'intake', text: 'Air Intake', x: 52, y: 68 },
  { id: 'wing', text: 'Wing', x: 65, y: 58 },
  { id: 'tail', text: 'Tail Fin', x: 75, y: 25 },
  { id: 'nozzle', text: 'Engine Exhaust', x: 88, y: 38 },
  { id: 'fuselage', text: 'Fuselage', x: 50, y: 48 },
  { id: 'gear', text: 'Landing Gear Bay', x: 55, y: 75 },
  { id: 'pylons', text: 'Hardpoints', x: 75, y: 70 },
];

export function Jet3D() {
  const [rotation, setRotation] = useState(0);
  const [targetRotation, setTargetRotation] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(null);

  // Smooth rotation logic using lerp (linear interpolation)
  useEffect(() => {
    const animate = () => {
      setRotation((prev) => {
        const diff = targetRotation - prev;
        // If the gap is small, snap to target
        if (Math.abs(diff) < 0.01) return targetRotation;
        return prev + diff * 0.1; // Smoothness factor
      });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [targetRotation]);

  // Handle Mouse and Touch Interactions
  const handleInteraction = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = x / rect.width;
    // Map 0-1 percentage to 0-360 degrees
    setTargetRotation(percentage * 360);
  };

  const onMouseMove = (e: React.MouseEvent) => handleInteraction(e.clientX);
  const onTouchMove = (e: React.TouchEvent) => handleInteraction(e.touches[0].clientX);

  // Initial Hint Timer
  useEffect(() => {
    const timer = setTimeout(() => setHintVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Calculate perspective variables
  const normalizedRotation = ((rotation % 360) + 360) % 360;
  // Determine if we are looking at the "back" of the image (simulated)
  const isBackView = normalizedRotation > 90 && normalizedRotation < 270;
  // Calculate a "squish" factor to simulate 3D depth as it rotates
  const squish = Math.abs(Math.cos((rotation * Math.PI) / 180));
  const scaleX = squish * 0.7 + 0.3; // Maintain some visibility even at edge-on angles

  return (
    <div 
      ref={containerRef}
      className="w-full h-full min-h-[500px] bg-slate-950 rounded-3xl overflow-hidden relative border border-slate-800 shadow-2xl cursor-ew-resize group"
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
    >
      {/* HUD Header */}
      <div className="absolute top-8 left-8 z-20 space-y-1 pointer-events-none">
        <h3 className="text-white font-black text-2xl tracking-tighter uppercase italic bg-primary/20 px-3 py-1 rounded-sm border-l-4 border-primary inline-block">
          Tactical Visualizer
        </h3>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] pl-1">
          F-16 System Diagnostics // Active
        </p>
      </div>

      {/* Interaction Hint */}
      <div 
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-opacity duration-1000 z-10 pointer-events-none",
          hintVisible ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="bg-black/60 backdrop-blur-md border border-primary/30 px-6 py-3 rounded-full">
          <p className="text-primary font-bold uppercase tracking-widest text-xs">
            Move cursor to rotate
          </p>
        </div>
      </div>

      {/* Main Jet Container */}
      <div className="absolute inset-0 flex items-center justify-center p-12 overflow-hidden [perspective:1200px]">
        <div 
          className="relative w-full max-w-4xl aspect-video transition-transform duration-75"
          style={{ 
            transform: `rotateY(${rotation}deg) scaleX(${scaleX})`,
            transformStyle: 'preserve-3d'
          }}
        >
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/c/c9/F-16_Fighting_Falcon_over_Iraq.jpg"
            alt="F-16 Fighting Falcon"
            fill
            unoptimized
            className="object-contain pointer-events-none"
            priority
          />

          {/* HUD Labels - Positioned relative to the jet */}
          {JET_LABELS.map((label) => (
            <div
              key={label.id}
              className={cn(
                "absolute transition-all duration-500",
                isBackView ? "opacity-0 scale-50 pointer-events-none" : "opacity-100 scale-100"
              )}
              style={{
                left: `${label.x}%`,
                top: `${label.y}%`,
                // Counter-rotate the label text so it stays flat to the screen
                transform: `rotateY(${-rotation}deg) scaleX(${1/scaleX}) translate(-50%, -50%)`,
              }}
            >
              {/* Leader Line Connection */}
              <div className="w-0.5 h-12 bg-primary/30 absolute bottom-full left-1/2 -translate-x-1/2 mb-1" />
              
              {/* Badge UI */}
              <div className="whitespace-nowrap bg-slate-900/90 border border-primary/50 text-white text-[9px] font-black uppercase tracking-wider px-3 py-1.5 rounded shadow-[0_0_20px_rgba(var(--primary),0.2)]">
                <span className="text-primary mr-2 font-mono">▸</span>
                {label.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer HUD Data */}
      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-20 pointer-events-none">
        <div className="space-y-3">
          <div className="flex gap-3 items-center">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Tracking Synchronized</span>
          </div>
          <div className="font-mono text-[10px] text-slate-500 bg-slate-900/50 p-2 rounded border border-slate-800 backdrop-blur-sm">
            ROT_Y_AXIS: {normalizedRotation.toFixed(2)}°<br/>
            PERSPECTIVE_SQUISH: {scaleX.toFixed(3)}
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Rotation Progress</div>
          <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div 
              className="h-full bg-primary transition-all duration-100 ease-out shadow-[0_0_10px_rgba(var(--primary),0.5)]" 
              style={{ width: `${(normalizedRotation / 360) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Scanning Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
}
