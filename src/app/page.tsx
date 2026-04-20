'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function WelcomePage() {
  const [crackers, setCrackers] = useState<{ id: number; top: string; left: string; delay: string }[]>([]);

  useEffect(() => {
    // Generate random positions for "crackers" after hydration to avoid mismatches
    const newCrackers = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`,
      delay: `${Math.random() * 2}s`,
    }));
    setCrackers(newCrackers);
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Background Cracker Effects */}
      {crackers.map((cracker) => (
        <div
          key={cracker.id}
          className="absolute text-yellow-400 animate-ping opacity-0"
          style={{
            top: cracker.top,
            left: cracker.left,
            animationDelay: cracker.delay,
            animationDuration: '1.5s',
            animationIterationCount: 'infinite'
          }}
        >
          <Sparkles size={Math.random() * 50 + 30} />
        </div>
      ))}

      {/* Main Text */}
      <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white text-center drop-shadow-[0_0_35px_rgba(255,255,255,0.6)] animate-in fade-in zoom-in duration-1000 z-10 uppercase">
        WE WELCOMES YOU
      </h1>
      
      {/* Floating sparkles around the text */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]">
          <Sparkles className="absolute top-1/4 left-1/4 text-primary animate-bounce delay-100" size={48} />
          <Sparkles className="absolute top-3/4 right-1/4 text-accent animate-bounce delay-300" size={36} />
          <Sparkles className="absolute bottom-1/4 left-1/3 text-yellow-500 animate-bounce delay-500" size={56} />
          <Sparkles className="absolute top-1/3 right-1/3 text-white animate-pulse" size={24} />
        </div>
      </div>
    </main>
  );
}
