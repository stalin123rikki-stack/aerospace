
'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function WelcomePage() {
  const [crackers, setCrackers] = useState<{ id: number; top: string; left: string; delay: string; size: number }[]>([]);
  
  const jetImage = PlaceHolderImages.find(img => img.id === 'jet-background');

  useEffect(() => {
    // Generate random positions and sizes for "crackers" after hydration to avoid mismatches
    const newCrackers = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`,
      delay: `${Math.random() * 2}s`,
      size: Math.random() * 40 + 20,
    }));
    setCrackers(newCrackers);
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Background Jet Image */}
      {jetImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={jetImage.imageUrl}
            alt="Military Jet Background"
            fill
            className="object-cover opacity-40 grayscale-[0.5]"
            priority
            data-ai-hint={jetImage.imageHint}
          />
          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950 opacity-60" />
        </div>
      )}

      {/* Background Cracker Effects */}
      {crackers.map((cracker) => (
        <div
          key={cracker.id}
          className="absolute text-yellow-400 animate-ping opacity-0 z-10"
          style={{
            top: cracker.top,
            left: cracker.left,
            animationDelay: cracker.delay,
            animationDuration: '1.5s',
            animationIterationCount: 'infinite'
          }}
        >
          <Sparkles size={cracker.size} />
        </div>
      ))}

      {/* Main Text */}
      <div className="relative z-20">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white text-center drop-shadow-[0_0_40px_rgba(255,255,255,0.4)] animate-in fade-in zoom-in duration-1000 uppercase italic">
          WELLCOME
        </h1>
      </div>
      
      {/* Floating sparkles around the text */}
      <div className="absolute inset-0 pointer-events-none z-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-2xl max-h-2xl">
          <Sparkles className="absolute top-1/4 left-1/4 text-primary animate-bounce delay-100" size={48} />
          <Sparkles className="absolute top-3/4 right-1/4 text-accent animate-bounce delay-300" size={32} />
          <Sparkles className="absolute bottom-1/4 left-1/3 text-yellow-500 animate-bounce delay-500" size={40} />
          <Sparkles className="absolute top-1/3 right-1/3 text-white animate-pulse" size={24} />
        </div>
      </div>
    </main>
  );
}
