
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
  Plane
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Page() {
  const [view, setView] = useState<'select' | 'undergrad' | 'graduated' | 'completed' | 'final'>('select');
  const [formData, setFormData] = useState({
    course: '',
    duration: '',
    gradYear: '',
    company: '',
    isSearching: false
  });

  const jetImage = "https://media.defense.gov/2003/Feb/10/2000030393/-1/-1/0/010205-F-1631A-001.JPG";

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setView('completed');
  };

  // --- Final Interface with Rotating Jet Image ---
  if (view === 'final') {
    return (
      <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-start p-4 md:p-8">
        <div className="w-full max-w-5xl space-y-8 animate-in fade-in duration-700">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              className="gap-2 text-slate-400 hover:text-white hover:bg-slate-800" 
              onClick={() => setView('completed')}
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 aspect-video lg:aspect-square relative overflow-hidden rounded-3xl border border-slate-800 shadow-2xl bg-slate-900 group">
               <div className="absolute top-8 left-8 z-20 space-y-1">
                <h3 className="text-white font-black text-2xl tracking-tighter uppercase italic bg-primary/20 px-3 py-1 rounded-sm border-l-4 border-primary inline-block">
                  Tactical Deployment
                </h3>
                <p className="text-slate-500 text-xs font-medium uppercase tracking-widest pl-1">
                  Active Profile • Combat Ready
                </p>
              </div>
              
              {/* Rotating Image Container */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-[180%] h-[180%] animate-[spin_40s_linear_infinite]">
                  <Image 
                    src={jetImage}
                    alt="F-16 Fighting Falcon"
                    fill
                    className="object-cover opacity-60 transition-opacity duration-700 group-hover:opacity-100"
                    unoptimized
                    data-ai-hint="F-16 fighter"
                  />
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between z-20">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] text-white/70 font-bold uppercase tracking-widest">System Online</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-6 pt-4">
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
                  Mission Ready
                </h2>
                <div className="h-1 w-20 bg-primary rounded-full" />
                <p className="text-slate-400 text-lg leading-relaxed">
                  Precision, power, and performance. Your profile has been analyzed and synchronized for deployment.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">Profile Authenticated</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">Career Pathway Locked</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Plane className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">Target Identified</span>
                </div>
              </div>

              <Button size="lg" className="w-full h-14 text-lg font-bold uppercase tracking-wider shadow-2xl shadow-primary/20">
                Launch Dashboard
              </Button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // --- Completed Interface ---
  if (view === 'completed') {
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

          <div className="flex flex-col items-center justify-center pt-20 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <CheckCircle2 className="w-10 h-10" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-slate-900">Next Steps</h1>
              <p className="text-slate-500 text-lg">Your profile has been successfully captured.</p>
            </div>
            <Button size="lg" onClick={() => setView('final')} className="gap-2 px-10 h-12 shadow-lg shadow-primary/20">
              Continue <ArrowRight className="w-4 h-4" />
            </Button>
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
                  <Button type="submit" size="lg" className="px-8 h-12 gap-2 shadow-lg shadow-primary/20">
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
                  <Button type="submit" size="lg" className="px-8 h-12 gap-2 shadow-lg shadow-primary/20">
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
