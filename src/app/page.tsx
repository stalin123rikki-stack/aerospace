'use client';

import React, { useState } from 'react';
import { GraduationCap, School, ArrowRight, BookOpen, Users, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function Page() {
  const [view, setView] = useState<'select' | 'undergrad'>('select');

  if (view === 'undergrad') {
    return (
      <main className="min-h-screen bg-slate-50 p-6 md:p-12">
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Undergraduate Workspace</h1>
              <p className="text-slate-500">Accelerate your military career while finishing your degree.</p>
            </div>
            <Button variant="outline" onClick={() => setView('select')}>Back to Selection</Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-primary">
              <CardHeader>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg">Study Tracks</CardTitle>
                <CardDescription>Military-aligned academic pathways and courses.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-500">Explore modules designed to bridge the gap between academia and tactical leadership.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-accent">
              <CardHeader>
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                  <Compass className="w-5 h-5 text-accent" />
                </div>
                <CardTitle className="text-lg">Career Compass</CardTitle>
                <CardDescription>Find roles matching your specific major.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-500">Our AI maps your degree progress to specialized military MOS categories.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-primary">
              <CardHeader>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg">Peer Network</CardTitle>
                <CardDescription>Connect with other student soldiers.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-500">Join a community of thousands pursuing military excellence during their studies.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-center space-y-4 max-w-2xl animate-in fade-in zoom-in duration-700">
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">
          Select Your Pathway
        </h1>
        <div className="flex justify-center gap-2">
          <div className="h-1 w-12 bg-primary rounded-full" />
          <div className="h-1 w-6 bg-accent rounded-full" />
          <div className="h-1 w-12 bg-primary rounded-full" />
        </div>
        <p className="text-slate-400 text-lg">
          Choose the program that fits your current academic status to receive tailored military training and career options.
        </p>
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-1000">
        {/* Graduated Bar */}
        <button 
          onClick={() => alert('Graduated space coming soon!')}
          className="group relative flex items-center gap-6 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:bg-slate-800/80 transition-all hover:scale-[1.02] hover:border-primary/50 shadow-2xl"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold text-white mb-1">Graduated</h2>
            <p className="text-slate-400 text-sm">Post-degree commissioning and career pathways.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-600 group-hover:text-primary transition-colors" />
        </button>

        {/* Undergraduated Bar */}
        <button 
          onClick={() => setView('undergrad')}
          className="group relative flex items-center gap-6 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:bg-slate-800/80 transition-all hover:scale-[1.02] hover:border-accent/50 shadow-2xl"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
            <School className="w-8 h-8 text-accent" />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold text-white mb-1">Undergraduated</h2>
            <p className="text-slate-400 text-sm">Student-to-Soldier programs and active scholarships.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-600 group-hover:text-accent transition-colors" />
        </button>
      </div>
    </main>
  );
}
