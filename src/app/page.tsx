'use client';

import React, { useState } from 'react';
import { 
  GraduationCap, 
  School, 
  ArrowRight, 
  ClipboardList,
  ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Page() {
  const [view, setView] = useState<'select' | 'undergrad' | 'graduated'>('select');
  const [formData, setFormData] = useState({
    course: '',
    duration: '',
    gradYear: ''
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  // --- Graduated Interface (Empty) ---
  if (view === 'graduated') {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-start p-4 md:p-8">
        <div className="w-full max-w-4xl space-y-6">
          <Button 
            variant="ghost" 
            className="gap-2 text-slate-500 hover:text-slate-900" 
            onClick={() => setView('select')}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
          
          <div className="h-[60vh] flex items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-white/50">
            <div className="text-center space-y-2">
              <GraduationCap className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-slate-400 font-medium">Graduated space is ready for your content.</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // --- Undergraduate Interface ---
  if (view === 'undergrad') {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Button 
            variant="ghost" 
            className="gap-2 text-slate-500 hover:text-slate-900" 
            onClick={() => setView('select')}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>

          <Card className="border-none shadow-xl ring-1 ring-slate-200">
            <CardHeader className="space-y-4 pb-8 border-b bg-white rounded-t-lg">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <ClipboardList className="w-7 h-7" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-slate-900">Academic Profile Setup</CardTitle>
                <CardDescription className="text-base text-slate-500">Enter your degree details to get started with your program.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleFormSubmit} className="space-y-8">
                <div className="grid gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="course" className="text-sm font-semibold text-slate-700">Currently which course are you doing now?</Label>
                    <Input 
                      id="course" 
                      placeholder="e.g. B.Tech Computer Science" 
                      className="h-12 border-slate-200 focus:ring-primary"
                      value={formData.course}
                      onChange={(e) => setFormData({...formData, course: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="duration" className="text-sm font-semibold text-slate-700">Duration of course</Label>
                      <Select onValueChange={(value) => setFormData({...formData, duration: value})}>
                        <SelectTrigger id="duration" className="h-12 border-slate-200">
                          <SelectValue placeholder="Select years" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 Years</SelectItem>
                          <SelectItem value="3">3 Years</SelectItem>
                          <SelectItem value="4">4 Years</SelectItem>
                          <SelectItem value="5">5+ Years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="gradYear" className="text-sm font-semibold text-slate-700">Graduation Year</Label>
                      <Input 
                        id="gradYear" 
                        type="number" 
                        placeholder="e.g. 2026" 
                        className="h-12 border-slate-200 focus:ring-primary"
                        value={formData.gradYear}
                        onChange={(e) => setFormData({...formData, gradYear: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <Button type="submit" size="lg" className="px-8 h-12 gap-2 shadow-lg shadow-primary/20">
                    Complete Profile <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
          
          <p className="text-center text-slate-400 text-sm">
            Your data is used to customize your recommendations.
          </p>
        </div>
      </main>
    );
  }

  // --- Selection Interface ---
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-center space-y-4 max-w-2xl animate-in fade-in zoom-in duration-700">
        <p className="text-slate-400 text-lg">
          Choose the program that fits your current academic status to receive tailored options.
        </p>
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-1000">
        {/* Graduated Bar */}
        <button 
          onClick={() => setView('graduated')}
          className="group relative flex items-center gap-6 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:bg-slate-800/80 transition-all hover:scale-[1.02] hover:border-primary/50 shadow-2xl"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold text-white mb-1">Graduated</h2>
            <p className="text-slate-400 text-sm">Post-degree pathways and career options.</p>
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
            <p className="text-slate-400 text-sm">Student programs and active scholarship opportunities.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-600 group-hover:text-accent transition-colors" />
        </button>
      </div>
    </main>
  );
}
