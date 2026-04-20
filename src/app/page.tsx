'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Crackers = () => {
  const [crackers, setCrackers] = useState<{ id: number; top: string; left: string; delay: string }[]>([]);

  useEffect(() => {
    const newCrackers = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
    }));
    setCrackers(newCrackers);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {crackers.map((c) => (
        <div
          key={c.id}
          className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-ping opacity-75"
          style={{
            top: c.top,
            left: c.left,
            animationDelay: c.delay,
          }}
        />
      ))}
      {crackers.map((c) => (
        <div
          key={`spark-${c.id}`}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
          style={{
            top: `${parseFloat(c.top) + (Math.random() - 0.5) * 5}%`,
            left: `${parseFloat(c.left) + (Math.random() - 0.5) * 5}%`,
            animationDelay: c.delay,
          }}
        />
      ))}
    </div>
  );
};

export default function Page() {
  const jetBg = PlaceHolderImages.find(img => img.id === 'jet-background')?.imageUrl || 'https://picsum.photos/seed/jet1/1920/1080';

  return (
    <main className="relative min-h-screen bg-slate-950 flex items-center justify-center overflow-hidden">
      {/* Tactical Jet Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={jetBg}
          alt="Tactical Background"
          fill
          className="object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000"
          priority
          data-ai-hint="fighter jet"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950" />
      </div>

      <Crackers />

      <div className="relative z-10 text-center space-y-8 animate-in zoom-in duration-1000">
        <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] select-none">
          WELLCOME
        </h1>
        <div className="flex justify-center gap-4">
          <div className="h-1 w-24 bg-primary rounded-full animate-pulse" />
          <div className="h-1 w-12 bg-accent rounded-full animate-pulse delay-75" />
          <div className="h-1 w-24 bg-primary rounded-full animate-pulse delay-150" />
        </div>
      </div>
    </main>
  );
}
