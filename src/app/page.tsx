'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function WelcomePage() {
  const [crackers, setCrackers] = useState<{ id: number; top: string; left: string; delay: string }[]>([]);

  useEffect(() => {
    // Generate random positions for "crackers" after hydration to avoid mismatches
    const newCrackers = Array.from({ length: 12 }).map((_, i) => ({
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
          <Sparkles size={Math.random() * 40 + 20} />
        </div>
      ))}

      {/* Main Text */}
      <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.5)] animate-in fade-in zoom-in duration-1000 z-10">
        WELCOME
      </h1>
      
      {/* Small floating sparkles around the text */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]">
          <Sparkles className="absolute top-1/4 left-1/4 text-primary animate-bounce delay-100" size={32} />
          <Sparkles className="absolute top-3/4 right-1/4 text-accent animate-bounce delay-300" size={24} />
          <Sparkles className="absolute bottom-1/4 left-1/3 text-yellow-500 animate-bounce delay-500" size={40} />
        </div>
      </div>
    </main>
  );
}
