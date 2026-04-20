'use client';

import React from 'react';
import { ChevronRight, GraduationCap, School } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SelectionPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 gap-8">
      <div className="w-full max-w-4xl space-y-6">
        <header className="text-center space-y-2 mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-primary">Academic Pathways</h1>
          <p className="text-muted-foreground">Select your current educational standing to continue.</p>
        </header>

        <div className="grid gap-6">
          {/* Graduated Bar */}
          <button 
            className={cn(
              "group relative flex items-center justify-between w-full p-8 rounded-2xl border-2 border-primary/20",
              "bg-card hover:bg-primary/5 hover:border-primary transition-all duration-300 text-left shadow-sm hover:shadow-md"
            )}
          >
            <div className="flex items-center gap-6">
              <div className="p-4 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">GRADUATED</h2>
                <p className="text-muted-foreground">Advanced training and career specialization for degree holders.</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors transform group-hover:translate-x-1" />
          </button>

          {/* Undergraduated Bar */}
          <button 
            className={cn(
              "group relative flex items-center justify-between w-full p-8 rounded-2xl border-2 border-accent/20",
              "bg-card hover:bg-accent/5 hover:border-accent transition-all duration-300 text-left shadow-sm hover:shadow-md"
            )}
          >
            <div className="flex items-center gap-6">
              <div className="p-4 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                <School className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">UNDERGRADUATED</h2>
                <p className="text-muted-foreground">Foundation courses and initial pathways for current students.</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </main>
  );
}
