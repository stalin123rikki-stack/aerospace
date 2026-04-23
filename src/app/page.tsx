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
  Plane,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Jet3D } from '@/components/Jet3D';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

  const f16Image = PlaceHolderImages.find(img => img.id === 'jet-f16');

  // --- Mission Ready Interface ---
  if (view === 'completed') {
    return (
      <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-start p-4 md:p-8">
        <div className="w-full max-w-6xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold tracking-tighter uppercase italic">
                <Plane className="w-5 h-5" />
                <span>Asset Briefing</span>
              </div>
              <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter">
                Aerostrike <span className="text-primary">System</span>
              </h1>
              <p className="text-slate-400 text-sm max-w-md">
                Technical specifications and operational overview of the multi-role fighter.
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Jet3D />
            </div>
            
            <div className="space-y-6">
              <Card className="bg-slate-900/50 border-slate-800 text-white overflow-hidden">
                <div className="relative h-64 w-full bg-slate-800">
                  {f16Image && (
                    <Image 
                      src={f16Image.imageUrl} 
                      alt={f16Image.description}
                      fill
                      className="object-cover"
                      priority
                      data-ai-hint={f16Image.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 text-primary mb-1">
                    <Info className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">General Information</span>
                  </div>
                  <CardTitle className="text-xl font-bold italic uppercase">Lockheed Martin F-16V</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    The F-16 Fighting Falcon is a compact, multi-role fighter aircraft. It is highly maneuverable and has proven itself in air-to-air combat and air-to-surface attack. It provides a relatively low-cost, high-performance weapon system for the United States and allied nations.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Max Speed</p>
                      <p className="text-sm font-bold">Mach 2.0+ (1,500 mph)</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">G-Limit</p>
                      <p className="text-sm font-bold">+9.0 G</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Service Ceiling</p>
                      <p className="text-sm font-bold">50,000+ ft</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Range</p>
                      <p className="text-sm font-bold">2,000+ nm</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Zap className="w-3 h-3" /> Mission Roles
                </h4>
                <ul className="grid grid-cols-1 gap-1.5">
                  {['Air Superiority', 'Tactical Reconnaissance', 'Precision Strike', 'SEAD Operations'].map((role, i) => (
                    <li key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-primary/50" />
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-8 border-t border-slate-900">
            <p className="text-slate-600 text-[10px] font-mono uppercase tracking-[0.4em]">
              End of briefing // Aerostrike Systems Protocol
            </p>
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
