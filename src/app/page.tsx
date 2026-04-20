'use client';

import React, { useState } from 'react';
import { ChevronRight, GraduationCap, School, ArrowLeft, BookOpen, Target, Users, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function SelectionPage() {
  const [view, setView] = useState<'selection' | 'undergraduate' | 'graduated'>('selection');

  // View for Undergraduates
  if (view === 'undergraduate') {
    return (
      <main className="min-h-screen bg-background p-6 md:p-12">
        <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b pb-8">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setView('selection')}
                className="rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="space-y-1">
                <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
                  <School className="w-8 h-8" />
                  Undergraduate Space
                </h1>
                <p className="text-muted-foreground">Your personalized foundation for Army excellence.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-accent/5 rounded-full border border-accent/20">
              <LayoutDashboard className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold text-accent uppercase tracking-wider">Dashboard Active</span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Academic Section */}
            <div className="group p-8 rounded-3xl border-2 border-transparent bg-card shadow-sm hover:border-accent hover:shadow-xl transition-all duration-300 space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Foundation Courses</h3>
                <p className="text-muted-foreground leading-relaxed">Access core tactical modules and academic requirements tailored for undergraduate candidates.</p>
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 rounded-xl h-12 text-lg">
                Explore Modules
              </Button>
            </div>

            {/* Career Section */}
            <div className="group p-8 rounded-3xl border-2 border-transparent bg-card shadow-sm hover:border-primary hover:shadow-xl transition-all duration-300 space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Military Pathways</h3>
                <p className="text-muted-foreground leading-relaxed">Map your current degree to specialized career paths within the modern digital Army.</p>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 rounded-xl h-12 text-lg">
                View Pathways
              </Button>
            </div>

            {/* Community Section */}
            <div className="group p-8 rounded-3xl border-2 border-transparent bg-card shadow-sm hover:border-slate-400 hover:shadow-xl transition-all duration-300 space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Peer Support</h3>
                <p className="text-muted-foreground leading-relaxed">Connect with mentors and fellow students in our exclusive candidate community.</p>
              </div>
              <Button variant="outline" className="w-full border-2 rounded-xl h-12 text-lg">
                Join Community
              </Button>
            </div>
          </div>

          <footer className="pt-12 text-center border-t">
            <p className="text-sm text-muted-foreground">© 2024 Army AI Precision Training Platform</p>
          </footer>
        </div>
      </main>
    );
  }

  // View for Graduated (Simple placeholder for now)
  if (view === 'graduated') {
    return (
      <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center space-y-6">
        <GraduationCap className="w-20 h-20 text-primary animate-bounce" />
        <h1 className="text-4xl font-bold">Graduated Space</h1>
        <p className="text-muted-foreground max-w-md">Advanced specialization and officer training modules are coming soon for degree holders.</p>
        <Button onClick={() => setView('selection')} variant="link" className="text-primary text-lg">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Selection
        </Button>
      </main>
    );
  }

  // Selection view (Default)
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 gap-8">
      <div className="w-full max-w-4xl space-y-6">
        <header className="text-center space-y-4 mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <h1 className="text-5xl font-extrabold tracking-tight text-primary">Academic Pathways</h1>
          <p className="text-xl text-muted-foreground">Select your current educational standing to continue your journey.</p>
        </header>

        <div className="grid gap-8">
          {/* Graduated Bar */}
          <button 
            onClick={() => setView('graduated')}
            className={cn(
              "group relative flex items-center justify-between w-full p-10 rounded-[2.5rem] border-2 border-primary/20",
              "bg-card hover:bg-primary/5 hover:border-primary transition-all duration-300 text-left shadow-lg hover:shadow-2xl"
            )}
          >
            <div className="flex items-center gap-8">
              <div className="p-6 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                <GraduationCap className="w-10 h-10" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">GRADUATED</h2>
                <p className="text-lg text-muted-foreground">Advanced training and career specialization for degree holders.</p>
              </div>
            </div>
            <ChevronRight className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-all duration-300 transform group-hover:translate-x-2" />
          </button>

          {/* Undergraduated Bar */}
          <button 
            onClick={() => setView('undergraduate')}
            className={cn(
              "group relative flex items-center justify-between w-full p-10 rounded-[2.5rem] border-2 border-accent/20",
              "bg-card hover:bg-accent/5 hover:border-accent transition-all duration-300 text-left shadow-lg hover:shadow-2xl"
            )}
          >
            <div className="flex items-center gap-8">
              <div className="p-6 rounded-2xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                <School className="w-10 h-10" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">UNDERGRADUATED</h2>
                <p className="text-lg text-muted-foreground">Foundation courses and initial pathways for current students.</p>
              </div>
            </div>
            <ChevronRight className="w-8 h-8 text-muted-foreground group-hover:text-accent transition-all duration-300 transform group-hover:translate-x-2" />
          </button>
        </div>
      </div>
    </main>
  );
}
