'use client';

import React, { useState } from 'react';
import { 
  GraduationCap, 
  School, 
  ArrowRight, 
  ClipboardList,
  ChevronLeft,
  Building2,
  Search,
  CheckCircle2,
  ShieldAlert,
  Zap,
  Target,
  Trophy
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Jet3D } from '@/components/Jet3D';

export default function Page() {
  const [view, setView] = useState<'select' | 'undergrad' | 'graduated' | 'completed'>('select');
  const [formData, setFormData] = useState({
    course: '',
    duration: '',
    gradYear: '',
    company: '',
    isSearching: false
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setView('completed');
  };

  const isUndergradValid = formData.course.trim() !== '' && 
                          formData.duration !== '' && 
                          formData.gradYear.trim() !== '';

  const isGradValid = formData.isSearching || formData.company.trim() !== '';

  // --- Mission Ready Interface (Restored) ---
  if (view === 'completed') {
    return (
      <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-start p-4 md:p-8">
        <div className="w-full max-w-6xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold tracking-tighter uppercase italic">
                <Trophy className="w-5 h-5" />
                <span>Mission Ready</span>
              </div>
              <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter">
                Tactical <span className="text-primary">Clearance</span> Granted
              </h1>
              <p className="text-slate-400 text-sm max-w-md">
                Your profile is synchronized. Explore the technical specifications of your primary mission asset.
              </p>
            </div>
            
            <Button 
              variant="outline" 
              className="border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900 gap-2"
              onClick={() => setView('select')}
            >
              <ChevronLeft className="w-4 h-4" /> Reset Authorization
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <Jet3D />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-slate-900">
            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Security Level</p>
                <p className="text-white font-bold text-sm">Classified / S-1</p>
              </div>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Asset Status</p>
                <p className="text-white font-bold text-sm">Combat Ready</p>
              </div>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Profile Lock</p>
                <p className="text-white font-bold text-sm">Biometric Sync-OK</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // --- Graduated Interface ---
  if (view === 'graduated') {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-start p-4 md:p-8">
        <div className="w-full max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Button 
            variant="ghost" 
            className="gap-2 text-slate-500 hover:text-slate-900" 
            onClick={() => setView('select')}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
          
          <Card className="border-none shadow-xl ring-1 ring-slate-200 overflow-hidden">
            <CardHeader className="space-y-4 pb-8 border-b bg-white">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-slate-900">Professional Profile Setup</CardTitle>
                <CardDescription className="text-base text-slate-500">Tell us about your current professional status.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="company" className="text-sm font-semibold text-slate-700">Which company are you with now?</Label>
                  <Input 
                    id="company" 
                    placeholder="e.g. Google, Microsoft" 
                    className="h-12 border-slate-200 focus:ring-primary"
                    value={formData.company}
                    disabled={formData.isSearching}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>

                <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <Checkbox 
                    id="searching" 
                    checked={formData.isSearching}
                    onCheckedChange={(checked) => setFormData({...formData, isSearching: checked as boolean, company: checked ? '' : formData.company})}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="searching"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
                    >
                      <Search className="w-3.5 h-3.5 text-slate-400" />
                      Still searching for a job?
                    </label>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="px-8 h-12 gap-2 shadow-lg shadow-primary/20"
                    disabled={!isGradValid}
                  >
                    Save Profile <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  // --- Undergraduate Interface ---
  if (view === 'undergrad') {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
                <CardDescription className="text-base text-slate-500">Enter your degree details to customize your experience.</CardDescription>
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
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="px-8 h-12 gap-2 shadow-lg shadow-primary/20"
                    disabled={!isUndergradValid}
                  >
                    Complete Profile <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  // --- Selection Interface ---
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="flex justify-center mb-2">
          <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20">
            <ShieldAlert className="w-12 h-12 text-primary" />
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic">
          Aerostrike <span className="text-primary">System</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl font-medium tracking-tight max-w-lg mx-auto">
          Your Tactical Advantage in Aerospace Careers.
        </p>
        <div className="h-1 w-24 bg-primary mx-auto rounded-full mt-6" />
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-1000">
        <button 
          onClick={() => setView('graduated')}
          className="group relative flex items-center gap-6 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:bg-slate-800/80 transition-all hover:scale-[1.02] hover:border-primary/50 shadow-2xl"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold text-white mb-1">Graduated</h2>
            <p className="text-slate-400 text-sm">Professional profile and career setup.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-600 group-hover:text-primary transition-colors" />
        </button>

        <button 
          onClick={() => setView('undergrad')}
          className="group relative flex items-center gap-6 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:bg-slate-800/80 transition-all hover:scale-[1.02] hover:border-accent/50 shadow-2xl"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
            <School className="w-8 h-8 text-accent" />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold text-white mb-1">Undergraduated</h2>
            <p className="text-slate-400 text-sm">Academic profile and student setup.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-600 group-hover:text-accent transition-colors" />
        </button>
      </div>
    </main>
  );
}